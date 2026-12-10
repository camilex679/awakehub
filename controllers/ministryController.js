import ministryService from "../services/ministryService.js"
import User from "../models/User.js"

const registerMinistry = async (req, res, next) => {

    try {
        const ministry = await ministryService.registerMinistry(req.body)

        res.status(200).json({
            message: "Ministério registrado com sucesso",
            data: ministry
        })


    } catch (error) {
        next(error)
    }

}

const approvedMinistries = async (req, res, next) => {

    try {
        const ministries = await ministryService.approvedMinistries(req.params.id)

        res.status(200).json({
            message: "Ministérios encontrados com sucesso",
            data: ministries
        })

    } catch (error) {
        next(error)
    }
}

const showByName = async (req, res, next) => {
    try {
        const ministry = await ministryService.showByName(
            req.params.name
        )

        res.status(200).json({
            message: "Ministério encontrado com sucesso",
            data: ministry
        })

    } catch (error) {
        next(error)
    }
}

const myMinistry = async (req, res, next) => {

    try {
        const ministry = await ministryService.myMinistry(
            req.params.id
        )

        res.status(200).json({
            message: "Ministério encontrado com sucesso",
            data: ministry
        })

    } catch (error) {
        next(error)
    }

}

const updateMinistries = async (req, res, next) => {
    try {
        const ministry = await ministryService.updateMinistries(req.params.id, req.body)

        res.status(200).json({
            message: "Ministério atualizado com sucesso",
            data: ministry
        })


    } catch (error) {
        next(error)
    }
}

const deleteMinistry = async (req, res, next) => {
    try {
        const ministry = await ministryService.deleteMinistry(req.params.id)

        res.status(200).json({
            message: "Ministério deletado com sucesso",
            data: ministry
        })

    } catch (error) {
        next(error)
    }
}

const approveMinistry = async (req, res, next) => {

    try {
        const ministry = await ministry


    } catch (error) {
        next(error)
    }
}

export default {

    registerMinistry,
    approvedMinistries,
    showByName,
    myMinistry,
    updateMinistries,
    deleteMinistry,
    approveMinistry

}