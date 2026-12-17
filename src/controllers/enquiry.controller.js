import Enquiry from '../models/Enquiry.js'

// POST /api/enquiries — public website enquiry form
export const createEnquiry = async (req, res) => {
  const { name, phone, email, product, message, source } = req.body

  const enquiry = await Enquiry.create({
    name,
    phone,
    email,
    product,
    message,
    source: source || 'website',
  })

  res.status(201).json({
    message: 'Enquiry received. Our sales team will contact you shortly.',
    id: enquiry._id,
  })
}

// GET /api/enquiries — sales dashboard (protect with auth in production)
export const getEnquiries = async (req, res) => {
  const { status } = req.query
  const filter = status ? { status } : {}
  const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 })
  res.json(enquiries)
}

// GET /api/enquiries/:id
export const getEnquiry = async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id)

  if (!enquiry) {
    return res.status(404).json({ message: 'Enquiry not found' })
  }

  res.json(enquiry)
}

// PUT /api/enquiries/:id — update status / notes
export const updateEnquiry = async (req, res) => {
  const { status, message, product } = req.body
  const updates = {}

  if (status) updates.status = status
  if (message) updates.message = message
  if (product) updates.product = product

  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  })

  if (!enquiry) {
    return res.status(404).json({ message: 'Enquiry not found' })
  }

  res.json(enquiry)
}

// DELETE /api/enquiries/:id
export const deleteEnquiry = async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id)

  if (!enquiry) {
    return res.status(404).json({ message: 'Enquiry not found' })
  }

  res.json({ message: 'Enquiry deleted', id: req.params.id })
}
