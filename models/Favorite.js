import mongoose from "mongoose"

const favoriteSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Users",
            required: true
        },

        eventId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Events",
            required: true
        }
    },
    {
        collection: "favorites",
        timestamps: true
    }
)

favoriteSchema.index(
    { userId: 1, eventId: 1 },
    { unique: true }
)

export default mongoose.model("Favorite", favoriteSchema)