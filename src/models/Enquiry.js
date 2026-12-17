import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot be more than 100 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [20, 'Phone cannot be more than 20 characters'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: [120, 'Email cannot be more than 120 characters'],
      default: '',
    },
    product: {
      type: String,
      trim: true,
      maxlength: [160, 'Product name cannot be more than 160 characters'],
      default: '',
    },
    message: {
      type: String,
      required: [true, 'Requirement message is required'],
      trim: true,
      maxlength: [2000, 'Message cannot be more than 2000 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'quoted', 'closed'],
      default: 'new',
    },
    source: {
      type: String,
      trim: true,
      default: 'website',
    },
  },
  { timestamps: true },
)

enquirySchema.index({ createdAt: -1 })

export default mongoose.model('Enquiry', enquirySchema)
