import express from "express"
import favoriteController from "../controllers/favoriteController.js"
import authMiddleware from "../middlewares/authMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, favoriteController.addFavorite)

router.get("/", authMiddleware, favoriteController.getFavorites)

router.delete("/:eventId", authMiddleware, favoriteController.removeFavorite)

export default router