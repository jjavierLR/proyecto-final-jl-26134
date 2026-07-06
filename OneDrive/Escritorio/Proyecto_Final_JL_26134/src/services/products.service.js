import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct
} from "../models/products.model.js";

export const getAllProductsService = async () => {
  try {
    return await getAllProducts();
  } catch (error) {
    throw { status: 500, message: "Error obteniendo productos" };
  }
};

export const getProductByIdService = async (id) => {
  try {
    return await getProductById(id);
  } catch (error) {
    throw { status: 500, message: "Error obteniendo producto" };
  }
};

export const createProductService = async (data) => {
  try {
    if (!data || Object.keys(data).length === 0) {
      throw { status: 400, message: "Datos de producto inválidos" };
    }

    return await createProduct(data);
  } catch (error) {
    throw error;
  }
};

export const deleteProductService = async (id) => {
  try {
    return await deleteProduct(id);
  } catch (error) {
    throw { status: 500, message: "Error eliminando producto" };
  }
};

export const updateProductService = async (id, data) => {
  try {
    if (!data || Object.keys(data).length === 0) {
      throw { status: 400, message: "Datos de actualización inválidos" };
    }

    return await updateProduct(id, data);
  } catch (error) {
    throw { status: 500, message: "Error actualizando producto" };
  }
};
