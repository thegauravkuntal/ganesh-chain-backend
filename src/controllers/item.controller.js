import Item from '../models/Item.js'

// GET /api/items
export const getItems = async (req, res) => {
  const items = await Item.find().sort({ createdAt: -1 })
  res.json(items)
}

// GET /api/items/:id
export const getItem = async (req, res) => {
  const item = await Item.findById(req.params.id)

  if (!item) {
    return res.status(404).json({ message: 'Item not found' })
  }

  res.json(item)
}

// POST /api/items
export const createItem = async (req, res) => {
  const item = await Item.create(req.body)
  res.status(201).json(item)
}

// PUT /api/items/:id
export const updateItem = async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  if (!item) {
    return res.status(404).json({ message: 'Item not found' })
  }

  res.json(item)
}

// DELETE /api/items/:id
export const deleteItem = async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id)

  if (!item) {
    return res.status(404).json({ message: 'Item not found' })
  }

  res.json({ message: 'Item deleted', id: req.params.id })
}
