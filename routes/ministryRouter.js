import express from "express"
import ministryController from "../controllers/ministryController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import authorizeMiddleware from "../middlewares/authorizeMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, ministryController.registerMinistry)
router.get("/", ministryController.approvedMinistries)
router.get("/name/:name", ministryController.showByName)
router.get("/pending", authMiddleware, authorizeMiddleware("admin"), ministryController.pendingMinistries)
router.get("/organizer/ministry", authMiddleware, authorizeMiddleware("organizer"), ministryController.myMinistry)
router.put("/:id", authMiddleware, authorizeMiddleware("organizer", "admin"), ministryController.updateMinistries)
router.delete("/:id", authMiddleware, authorizeMiddleware("admin"), ministryController.deleteMinistry)
router.patch("/:id/approve", authMiddleware, authorizeMiddleware("admin"), ministryController.approveMinistry)
router.patch("/:id/reject", authMiddleware, authorizeMiddleware("admin"), ministryController.rejectMinistry)

export default router