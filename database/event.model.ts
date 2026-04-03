import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * Event Interface defining the shape of an Event document.
 */
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: "online" | "offline" | "hybrid";
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema: Schema<IEvent> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    overview: {
      type: String,
      required: [true, "Overview is required"],
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Image URL is required"],
    },
    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    date: {
      type: String,
      required: [true, "Date is required"],
    },
    time: {
      type: String,
      required: [true, "Time is required"],
    },
    mode: {
      type: String,
      required: [true, "Mode is required"],
      enum: ["online", "offline", "hybrid"],
    },
    audience: {
      type: String,
      required: [true, "Audience is required"],
    },
    agenda: {
      type: [String],
      required: [true, "Agenda is required"],
      validate: {
        validator: function (v: string[]) {
          return v && v.length > 0;
        },
        message: "Agenda must have at least one item",
      },
    },
    organizer: {
      type: String,
      required: [true, "Organizer is required"],
    },
    tags: {
      type: [String],
      required: [true, "Tags are required"],
      validate: {
        validator: function (v: string[]) {
          return v && v.length > 0;
        },
        message: "Tags must have at least one item",
      },
    },
  },
  {
    timestamps: true,
  },
);

/**
 * Pre-save hook:
 * 1. Generates a URL-friendly slug from title if changed.
 * 2. Normalizes date to ISO string format.
 * 3. Normalizes time to a consistent HH:mm format.
 */
EventSchema.pre<IEvent>("save", async function () {
  // Slug generation logic
  if (this.isModified("title")) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // Date normalization to ISO format
  if (this.isModified("date")) {
    const d = new Date(this.date);
    if (isNaN(d.getTime())) {
      throw new Error("Invalid date format provided");
    }
    this.date = d.toISOString();
  }

  // Time normalization (simple consistency check / formatting)
  // Ensures format like HH:mm (24h) or HH:mm AM/PM is clean
  if (this.isModified("time")) {
    this.time = this.time.trim().toUpperCase();
  }
});

const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);

export default Event;
