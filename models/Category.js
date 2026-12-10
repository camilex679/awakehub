import mongoose from "mongoose"

const CategoriesSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },

        description: {
            type: String,
            trim: true
        },

        active: {
            type: Boolean,
            default: true
        },
    },
    {
        collection: "categories",
        timestamps: true,
    }
)

export default mongoose.model("Categories", CategoriesSchema)