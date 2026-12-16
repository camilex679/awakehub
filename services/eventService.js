import mongoose from "mongoose"
import Events from "../models/Events.js"
import Ministry from "../models/Ministry.js"

const registerEvent = async (data, userId) => {
    const {
        title,
        description,
        date,
        time,
        location,
        neighborhood,
        category,
        ministryId,
        ticketType,
        value,
        image
    } = data

    if (!mongoose.isValidObjectId(ministryId)) {
        const error = new Error("ID do ministério inválido")
        error.statusCode = 400
        throw error
    }

    const ministry = await Ministry.findById(ministryId)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    if (ministry.status !== "approved" || ministry.active === false) {
        const error = new Error("O ministério precisa estar aprovado e ativo")
        error.statusCode = 400
        throw error
    }

    if (String(ministry.responsibleUser) !== String(userId)) {
        const error = new Error("Você não é responsável por este ministério")
        error.statusCode = 403
        throw error
    }

    if (!["free", "paid"].includes(ticketType)) {
        const error = new Error("Tipo de ingresso inválido")
        error.statusCode = 400
        throw error
    }

    if (ticketType === "paid" && (typeof value !== "number" || value <= 0)) {
        const error = new Error("Eventos pagos precisam de um valor maior que zero")
        error.statusCode = 400
        throw error
    }

    const event = new Events({
        title,
        description,
        date,
        time,
        location,
        neighborhood,
        category,
        ministryId,
        ticketType,
        value: ticketType === "free" ? 0 : value,
        image,
        status: "pending",
        active: true
    })

    await event.save()

    return event
}

const approvedEvents = async () => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return await Events.find({
        status: "approved",
        active: true,
        date: { $gte: today }
    })
        .populate("category")
        .populate("ministryId")
}

const eventById = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const event = await Events.findOne({
        _id: id,
        status: "approved",
        active: true
    })
        .populate("category")
        .populate("ministryId")

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    return event
}

const eventByName = async (name) => {
    const event = await Events.findOne({
        title: { $regex: name, $options: "i" },
        status: "approved",
        active: true
    })
        .populate("category")
        .populate("ministryId")

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    return event
}

const updateEvent = async (id, data, userId, role) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const event = await Events.findById(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    if (event.active === false) {
        const error = new Error("Evento inativo")
        error.statusCode = 400
        throw error
    }

    if (role !== "admin") {
        const ministry = await Ministry.findById(event.ministryId)

        if (!ministry || String(ministry.responsibleUser) !== String(userId)) {
            const error = new Error("Você não tem permissão para atualizar este evento")
            error.statusCode = 403
            throw error
        }

        if (ministry.status !== "approved" || ministry.active === false) {
            const error = new Error("O ministério precisa estar aprovado e ativo")
            error.statusCode = 400
            throw error
        }
    }

    const {
        title,
        description,
        date,
        time,
        location,
        neighborhood,
        category,
        ticketType,
        value,
        image
    } = data

    const newTicketType = ticketType !== undefined ? ticketType : event.ticketType
    const newValue = value !== undefined ? value : event.value

    if (!["free", "paid"].includes(newTicketType)) {
        const error = new Error("Tipo de ingresso inválido")
        error.statusCode = 400
        throw error
    }

    if (newTicketType === "paid" && (typeof newValue !== "number" || newValue <= 0)) {
        const error = new Error("Eventos pagos precisam de um valor maior que zero")
        error.statusCode = 400
        throw error
    }

    if (title !== undefined) event.title = title
    if (description !== undefined) event.description = description
    if (date !== undefined) event.date = date
    if (time !== undefined) event.time = time
    if (location !== undefined) event.location = location
    if (neighborhood !== undefined) event.neighborhood = neighborhood
    if (category !== undefined) event.category = category
    if (ticketType !== undefined) event.ticketType = ticketType
    if (value !== undefined) event.value = value
    if (image !== undefined) event.image = image

    if (newTicketType === "free") {
        event.value = 0
    }

    if (role !== "admin") {
        event.status = "pending"
    }

    await event.save()

    return event
}

const deleteEvent = async (id, userId, role) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const event = await Events.findById(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    if (role !== "admin") {
        const ministry = await Ministry.findById(event.ministryId)

        if (!ministry || String(ministry.responsibleUser) !== String(userId)) {
            const error = new Error("Você não tem permissão para excluir este evento")
            error.statusCode = 403
            throw error
        }
    }

    event.active = false
    await event.save()

    return event
}

const approveEvent = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const event = await Events.findById(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    if (event.active === false) {
        const error = new Error("Evento inativo")
        error.statusCode = 400
        throw error
    }

    const ministry = await Ministry.findById(event.ministryId)

    if (!ministry || ministry.status !== "approved" || ministry.active === false) {
        const error = new Error("O ministério precisa estar aprovado e ativo")
        error.statusCode = 400
        throw error
    }

    event.status = "approved"

    await event.save()

    return event
}

const rejectEvent = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID do evento inválido")
        error.statusCode = 400
        throw error
    }

    const event = await Events.findById(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    event.status = "rejected"

    await event.save()

    return event
}

const pendingEvents = async () => {
    return await Events.find({
        status: "pending",
        active: true
    })
        .populate("category")
        .populate("ministryId")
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