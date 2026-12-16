import mongoose from "mongoose"

const categoriesSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        description: {
            type: String,
            trim: true
        },

        active: {
            type: Boolean,
            default: true
        }
    },
    {
        collection: "categories",
        timestamps: true
    }
)

export default mongoose.model("Categories", categoriesSchema)