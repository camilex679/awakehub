
import mongoose from "mongoose"

const EventsSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        date: {
            type: Date,
            required: true
        },

        time: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        neighborhood: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Categories",
            required: true
        },

        ministryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Ministries",
            required: true
        },

        ticketType: {
            type: String,
            required: true,
            trim: true
        },

        value: {
            type: Number,
            required: false,
            min: 0
        },

        image: {
            type: String,
            required: false,
            trim: true
        },

        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
        },

        active: {
            type: Boolean,
            default: true
        }
    },
    {
        collection: "events",
        timestamps: true
    }
)

export default mongoose.model("Events", EventsSchema)
