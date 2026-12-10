import express from "express"
import ministryController from "../controllers/ministryController.js"

const router  = express.Router()

router.post("/", ministryController.registerMinistry),
router.get ("/", ministryController.approvedMinistries),
router.get ("/name/", ministryController.showByName),
router.get ("/organizer/ministry", ministryController.myMinistry),
router.put ("/:id", ministryController.updateMinistries),
router.delete ("/:id/", ministryController.deleteMinistry),
router.patch ("/approve/:id", ministryController.approvedMinistry)

export default router