import express from 'express';
import authMiddleware from '../middleware/auth.js';
import * as contactController from '../controllers/contact.controller.js';

const router = express.Router();

// CREATE contact
router.post('/', contactController.createContact);

// GET all contacts (PROTECTED)
router.get('/', authMiddleware, contactController.getAllContacts);

// GET one contact by id (PROTECTED)
router.get('/:id', authMiddleware, contactController.getContactById);

// DELETE contact (PROTECTED) – simple inline handler
router.delete('/:id', authMiddleware, (req, res) => {
  const id = req.params.id;
  return res.json({ message: `Contact with id ${id} deleted (placeholder)` });
});

export default router;
