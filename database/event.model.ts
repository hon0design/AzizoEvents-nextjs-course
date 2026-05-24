import mongoose, { Schema, Document, Model } from "mongoose";
import { createSlug } from "@/lib/utils"; // Utility to generate slug (create if not exists)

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

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    overview: {
      type: String,
      required: [true, "Overview is required"],
    },
    image: {
      type: String,
      required: [true, "Image is required"],
    },
    venue: {
      type: String,
      required: [true, "Venue is required"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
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
      enum: ["online", "offline", "hybrid"],
      required: [true, "Mode is required"],
    },
    audience: {
      type: String,
      required: [true, "Audience is required"],
    },
    agenda: [
      {
        type: String,
        required: true,
      },
    ],
    organizer: {
      type: String,
      required: [true, "Organizer is required"],
    },
    tags: [{ type: String }],
  },
  { timestamps: true },
);

// Pre-save hook for slug generation and date normalization
EventSchema.pre<IEvent>("save", async function (next) {
  // Generate slug only if title changed or no slug exists
  if (!this.slug || this.isModified("title")) {
    this.slug = createSlug(this.title);
  }

  // Normalize date to ISO format (YYYY-MM-DD)
  if (this.date) {
    try {
      const dateObj = new Date(this.date);
      if (!isNaN(dateObj.getTime())) {
        this.date = dateObj.toISOString().split("T")[0];
      }
    } catch (error) {
      return next(new Error("Invalid date format"));
    }
  }

  // Normalize time format
  if (this.time) {
    this.time = this.time.trim();
  }

  next();
});

const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);

export default Event;
