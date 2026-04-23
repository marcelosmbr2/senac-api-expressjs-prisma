import { Router } from 'express'
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/user.controller'
import { login } from '../controllers/auth.controller'
import { authMiddleware } from "../middlewares/auth";
import { adminMiddleware } from '../middlewares/admin';

const router = Router()

// User CRUD
router.get('/users', authMiddleware, getUsers)
router.get('/users/:id', authMiddleware, getUserById)
router.post('/users', authMiddleware, createUser)
router.put('/users/:id', authMiddleware, updateUser)
router.delete('/users/:id', authMiddleware, adminMiddleware, deleteUser)

// Authentication
router.post("/login", login)

export default router
