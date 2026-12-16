import express from "express"
import userController from "../controllers/userController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import authorizeMiddleware from "../middlewares/authorizeMiddleware.js"

const router = express.Router()

router.get("/", authMiddleware, authorizeMiddleware("admin"), userController.allUsers)

router.get("/:id", authMiddleware, authorizeMiddleware("admin"), userController.findUserById)

router.get("/:name/name", authMiddleware, authorizeMiddleware("admin"), userController.findUserByName)

router.put("/:id", authMiddleware, userController.updateUser)

router.delete("/:id", authMiddleware, authorizeMiddleware("admin"), userController.deleteUser)

export default router