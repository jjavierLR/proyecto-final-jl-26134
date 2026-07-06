import { Router } from "express";
import {
  getProductsController,
  getProductByIdController,
  createProductController,
  deleteProductController,
  updateProductController
} from "../controllers/products.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

// Públicas
router.get("/", getProductsController);
router.get("/:id", getProductByIdController);

// Protegidas
router.post("/create", authMiddleware, createProductController);
router.put("/:id", authMiddleware, updateProductController);
router.delete("/:id", authMiddleware, deleteProductController);

export default router;
