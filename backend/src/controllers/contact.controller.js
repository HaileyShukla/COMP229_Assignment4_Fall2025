import Contact from '../models/contact.model.js';

export async function getAllContacts(req, res) {
  const data = await Contact.find();
  res.json(data);
}

export async function getContactById(req, res) {
  const one = await Contact.findById(req.params.id);
  if (!one) return res.status(404).json({ message: 'Not found' });
  res.json(one);
}

export async function createContact(req, res) {
  const created = await Contact.create(req.body);
  res.status(201).json(created);
}

export async function updateContactById(req, res) {
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!updated) return res.status(404).json({ message: 'Not found' });
  res.json(updated);
}

export async function deleteContactById(req, res) {
  const deleted = await Contact.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'deleted', id: req.params.id });
}

export async function deleteAllContacts(_req, res) {
  const result = await Contact.deleteMany({});
  res.json({ message: 'all contacts removed', deletedCount: result.deletedCount });
}
