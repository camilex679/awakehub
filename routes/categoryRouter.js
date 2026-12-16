import express from "express"
import categoryController from "../controllers/categoryController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import authorizeMiddleware from "../middlewares/authorizeMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, authorizeMiddleware("admin"), categoryController.registerCategory)

router.get("/", categoryController.allCategories)

router.get("/name/:name", categoryController.categoryByName)

router.put("/:id", authMiddleware, authorizeMiddleware("admin"), categoryController.updateCategory)

router.delete("/:id", authMiddleware, authorizeMiddleware("admin"), categoryController.deleteCategory)

export default router