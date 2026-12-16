
import eventService from "../services/eventService.js"

const registerEvent = async (req, res, next) => {
    try {
        const event = await eventService.registerEvent(
            req.body,
            req.user._id
        )

        res.status(201).json({
            message: "Evento cadastrado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const approvedEvents = async (req, res, next) => {
    try {
        const events = await eventService.approvedEvents()

        res.status(200).json({
            message: "Eventos encontrados com sucesso",
            data: events
        })
    } catch (error) {
        next(error)
    }
}

const eventById = async (req, res, next) => {
    try {
        const event = await eventService.eventById(req.params.id)

        res.status(200).json({
            message: "Evento encontrado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const eventByName = async (req, res, next) => {
    try {
        const event = await eventService.eventByName(req.params.name)

        res.status(200).json({
            message: "Evento encontrado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const updateEvent = async (req, res, next) => {
    try {
        const event = await eventService.updateEvent(
            req.params.id,
            { ...req.body },
            req.user._id,
            req.user.role
        )

        res.status(200).json({
            message: "Evento atualizado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const deleteEvent = async (req, res, next) => {
    try {
        const event = await eventService.deleteEvent(
            req.params.id,
            req.user._id,
            req.user.role
        )

        res.status(200).json({
            message: "Evento excluído com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const approveEvent = async (req, res, next) => {
    try {
        const event = await eventService.approveEvent(req.params.id)

        res.status(200).json({
            message: "Evento aprovado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const rejectEvent = async (req, res, next) => {
    try {
        const event = await eventService.rejectEvent(req.params.id)

        res.status(200).json({
            message: "Evento rejeitado com sucesso",
            data: event
        })
    } catch (error) {
        next(error)
    }
}

const pendingEvents = async (req, res, next) => {
    try {
        const events = await eventService.pendingEvents()

        res.status(200).json({
            message: "Eventos pendentes encontrados com sucesso",
            data: events
        })
    } catch (error) {
        next(error)
    }
}

export default {
    registerEvent,
    approvedEvents,
    eventById,
    eventByName,
    updateEvent,
    deleteEvent,
    approveEvent,
    rejectEvent,
    pendingEvents
}
