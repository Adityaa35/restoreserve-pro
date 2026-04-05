const mongoose = require('mongoose');
const { BOOKING_STATUS } = require('../../config/constants');

const bookingSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    restaurantId: {
      type: String,
      required: true,
      index: true,
    },
    tableId: {
      type: String,
      required: true,
      index: true,
    },
    slotId: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
      match: [/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'],
      index: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    guestCount: {
      type: Number,
      required: true,
      min: [1, 'At least 1 guest is required'],
      max: [50, 'Cannot exceed 50 guests per booking'],
    },
    status: {
      type: String,
      enum: Object.values(BOOKING_STATUS),
      default: BOOKING_STATUS.PENDING,
      index: true,
    },
    specialRequests: {
      type: String,
      maxlength: [500, 'Special requests cannot exceed 500 characters'],
      default: null,
    },
    cancellationReason: {
      type: String,
      default: null,
    },
    cancelledAt: {
      type: Date,
      default: null,
    },
    cancelledBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    confirmedAt: {
      type: Date,
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    guestInfo: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

bookingSchema.index({ restaurantId: 1, date: 1, status: 1 });
bookingSchema.index({ customerId: 1, status: 1, date: -1 });
bookingSchema.index({ tableId: 1, date: 1, status: 1 });
bookingSchema.index({ restaurantId: 1, tableId: 1, date: 1, slotId: 1, status: 1 });

module.exports = mongoose.model('Booking', bookingSchema);