import express from 'express'
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
} from '../controllers/userController.js'

export const router = express.Router()

router.get('/', getUsers)
router.post('/', createUser)
router.put('/', updateUser)
router.delete('/:id', deleteUser)

export default router
