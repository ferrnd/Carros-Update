import express from "express";
import {
  getAllCarros,
  getCarrosById,
  createCarros,
  deleteCarros,
  updateCarro,
} from "../controllers/carrosController.js";

const router = express.Router();

router.get("/", getAllCarros);
router.get("/:id", getCarrosById);
router.post("/", createCarros);
router.delete("/:id", deleteCarros);
router.put("/:id", updateCarro);

export default router;
