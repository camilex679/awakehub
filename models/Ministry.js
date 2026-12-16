
import mongoose from "mongoose"

const MinistriesSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true
        },

        type: {
            type: String,
            required: true,
            trim: true
        },

        neighborhood: {
            type: String,
            required: true,
            trim: true
        },

        address: {
            type: String,
            required: true,
            trim: true
        },

        phone: {
            type: String,
            trim: true
        },

        email: {
            type: String,
            trim: true
        },

        timeCult: {
            type: Array,
            required: false
        },

        socialMidia: {
            type: Object,
            required: false
        },

        responsibleUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true
        },

        responsiblePosition: {
            type: String,
            required: true,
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
        collection: "ministries",
        timestamps: true
    }
)

export default mongoose.model("Ministries", MinistriesSchema)
