import { Router } from 'express'
import {
  createEnquiry,
  deleteEnquiry,
  getEnquiries,
  getEnquiry,
  updateEnquiry,
} from '../controllers/enquiry.controller.js'

const router = Router()

router.route('/').get(getEnquiries).post(createEnquiry)
router.route('/:id').get(getEnquiry).put(updateEnquiry).delete(deleteEnquiry)

export default router
