import express from 'express';
import authMiddleware from '../middleware/auth.js';
import * as userController from '../controllers/user.controller.js';

const router = express.Router();

// CREATE user (e.g. registration)
router.post('/', userController.createUser);

// GET all users (PROTECTED)
router.get('/', authMiddleware, userController.getAllUsers);

// GET one user (PROTECTED)
router.get('/:id', authMiddleware, userController.getUserById);

// DELETE user (PROTECTED)
router.delete('/:id', authMiddleware, (req, res) => {
  const id = req.params.id;
  return res.json({ message: `User with id ${id} deleted (placeholder)` });
});

export default router;
