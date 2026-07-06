import { loginService } from "../services/auth.service.js";

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await loginService(email, password);

    res.status(200).json(data);
  } catch (error) {
    res.status(error.status || 500).json({
      status: error.status || 500,
      message: error.message || "Error en autenticación",
    });
  }
};

