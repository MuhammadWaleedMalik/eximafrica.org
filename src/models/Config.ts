import mongoose from 'mongoose';

const ConfigSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'Exim Africa',
  },
  contactEmail: {
    type: String,
    default: 'contact@eximafrica.invalid',
  },
  contactPhone: {
    type: String,
    default: '12345678',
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
