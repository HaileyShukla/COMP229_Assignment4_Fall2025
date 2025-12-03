import User from '../models/user.model.js';

export async function getAllUsers(req, res) {
  const data = await User.find();
  res.json(data);
}

export async function getUserById(req, res) {
  const one = await User.findById(req.params.id);
  if (!one) return res.status(404).json({ message: 'Not found' });
  res.json(one);
}

export async function createUser(req, res) {
  try {
    const created = await User.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    // Duplicate email
    if (err && err.code === 11000) {
      return res.status(409).json({ message: 'Email already exists' });
    }
    return res.status(400).json({ message: err.message || 'Failed to create user' });
  }
}

export async function updateUserById(req, res) {
  const payload = { ...req.body, updated: new Date() };
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    payload,
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}

export async function deleteUserById(req, res) {
  const deleted = await User.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'deleted', id: req.params.id });
}

export async function deleteAllUsers(_req, res) {
  const result = await User.deleteMany({});
  res.json({ message: 'all users removed', deletedCount: result.deletedCount });
}
