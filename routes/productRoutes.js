import express from "express";
import multer from "multer";
import { storage } from "../config/cloudinary.js";
import { getProducts,createProduct, deleteProduct ,show, updateProduct} from "../controllers/productController.js";

const router = express.Router();

const upload = multer({ storage });

// Routes
router.get("/", getProducts);
router.get("/:id", show);
router.post("/", upload.single("image"), createProduct);
router.delete("/:id", deleteProduct);
router.post("/:id", upload.single("image"), updateProduct);

export default router;
