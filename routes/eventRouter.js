
import express from "express"
import eventController from "../controllers/eventController.js"
import authMiddleware from "../middlewares/authMiddleware.js"
import authorize from "../middlewares/authorizeMiddleware.js"
import authorizeMiddleware from "../middlewares/authorizeMiddleware.js"

const router = express.Router()

router.post("/", authMiddleware, authorizeMiddleware("organizer"), eventController.registerEvent)

router.get("/", eventController.approvedEvents)

router.get("/pending", authMiddleware, authorizeMiddleware("admin"), eventController.pendingEvents)

router.get("/name/:name", eventController.eventByName)

router.get("/:id", eventController.eventById)

router.put("/:id", authMiddleware, authorizeMiddleware("organizer", "admin"), eventController.updateEvent)

router.delete("/:id", authMiddleware, authorizeMiddleware("organizer", "admin"), eventController.deleteEvent)

router.patch("/:id/approve", authMiddleware, authorizeMiddleware("admin"), eventController.approveEvent)

router.patch("/:id/reject", authMiddleware, authorizeMiddleware("admin"), eventController.rejectEvent)

export default router
