import mongoose from "mongoose"
import Favorite from "../models/Favorite.js"
import Events from "../models/Events.js"

const addFavorite = async (userId, data) => {
    const { eventId } = data

    if (!eventId) {
        const error = new Error("O ID do evento é obrigatório")
        error.statusCode = 400
        throw error
    }

    if (!mongoose.isValidObjectId(eventId)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const event = await Events.findOne({
        _id: eventId,
        status: "approved",
        active: true
    })

    if (!event) {
        const error = new Error("Evento não encontrado ou não aprovado")
        error.statusCode = 404
        throw error
    }

    const favoriteExists = await Favorite.findOne({
        userId,
        eventId
    })

    if (favoriteExists) {
        const error = new Error("Este evento já está nos seus favoritos")
        error.statusCode = 400
        throw error
    }

    const favorite = await Favorite.create({
        userId,
        eventId
    })

    return favorite
}

const getFavorites = async (userId) => {
    const favorites = await Favorite.find({
        userId
    })
        .populate("eventId")
        .sort({ createdAt: -1 })

    return favorites.filter(favorite =>
        favorite.eventId &&
        favorite.eventId.status === "approved" &&
        favorite.eventId.active === true
    )
}

const removeFavorite = async (userId, eventId) => {
    if (!mongoose.isValidObjectId(eventId)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const favorite = await Favorite.findOneAndDelete({
        userId,
        eventId
    })

    if (!favorite) {
        const error = new Error("Favorito não encontrado")
        error.statusCode = 404
        throw error
    }

    return favorite
}

export default {
    addFavorite,
    getFavorites,
    removeFavorite
}