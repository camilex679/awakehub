import express from "express"
import userController from "../controllers/userController.js"

const router  = express.Router()


router.get ("/", userController.allUsers),
router.get ("/:id", userController.findUserById),
router.get ("/:name/name", userController.findUserByName),
router.put ("/:id/", userController.updateUser),
router.delete ("/:id", userController.deleteUser)


export default router;