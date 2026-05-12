import mongoose from 'mongoose';

const ConfigSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'Exim Africa',
  },
  contactEmail: {
    type: String,
    default: 'contact@eximafrica.com',
  },
  contactPhone: {
    type: String,
    default: '+1234567890',
  },
  address: {
    type: String,
    default: '123 Business Rd, City, Country',
  },
  footerText: {
    type: String,
    default: '© 2024 Exim Africa. All rights reserved.',
  },
}, { timestamps: true });

export default mongoose.models.Config || mongoose.model('Config', ConfigSchema);
