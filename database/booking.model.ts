import mongoose, { Schema, Document, Model } from "mongoose";
import Event from "./event.model";

/**
 * Booking Interface defining the shape of a Booking document.
 */
export interface IBooking extends Document {
  eventId: mongoose.Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema<IBooking> = new Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID is required"],
      index: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Please provide a valid email adress",
      ],
    },
  },
  {
    timestamps: true,
  },
);

/**
 * Pre-save hook: Checks if the referenced Event exists before saving.
 */
BookingSchema.pre<IBooking>("save", async function () {
  const eventExists = await Event.findById(this.eventId);
  if (!eventExists) {
    throw new Error(
      `Event with ID "${this.eventId}" does not exist. Booking failed.`,
    );
  }
});

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
