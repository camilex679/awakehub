import favoriteService from "../services/favoriteService.js"

const addFavorite = async (req, res, next) => {
    try {
        const favorite = await favoriteService.addFavorite(
            req.user._id,
            req.body
        )

        return res.status(201).json({
            message: "Evento adicionado aos favoritos com sucesso",
            data: favorite
        })

    } catch (error) {
        next(error)
    }
}

const getFavorites = async (req, res, next) => {
    try {
        const favorites = await favoriteService.getFavorites(
            req.user._id
        )

        return res.status(200).json({
            message: "Favoritos encontrados com sucesso",
            total: favorites.length,
            data: favorites
        })

    } catch (error) {
        next(error)
    }
}

const removeFavorite = async (req, res, next) => {
    try {
        const favorite = await favoriteService.removeFavorite(
            req.user._id,
            req.params.eventId
        )

        return res.status(200).json({
            message: "Evento removido dos favoritos com sucesso",
            data: favorite
        })

    } catch (error) {
        next(error)
    }
}

export default {
    addFavorite,
    getFavorites,
    removeFavorite
}