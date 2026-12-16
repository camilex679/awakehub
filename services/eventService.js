
import Events from "../models/Events.js"
import Ministry from "../models/Ministry.js"

const registerEvent = async (data, userId) => {
    const ministry = await Ministry.findById(data.ministryId)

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

    const event = new Events({
        ...data,
        status: "pending",
        active: true
    })

    await event.save()

    return event
}

const approvedEvents = async () => {
    return await Events.find({
        status: "approved",
        active: true
    })
        .populate("category")
        .populate("ministryId")
}

const eventById = async (id) => {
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
    const event = await Events.findById(id)

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    if (role !== "admin") {
        const ministry = await Ministry.findById(event.ministryId)

        if (!ministry || String(ministry.responsibleUser) !== String(userId)) {
            const error = new Error("Você não tem permissão para atualizar este evento")
            error.statusCode = 403
            throw error
        }
    }

    delete data.status
    delete data.active
    delete data.ministryId

    const updatedEvent = await Events.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    return updatedEvent
}

const deleteEvent = async (id, userId, role) => {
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
    const event = await Events.findByIdAndUpdate(
        id,
        { status: "approved" },
        { new: true }
    )

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

    return event
}

const rejectEvent = async (id) => {
    const event = await Events.findByIdAndUpdate(
        id,
        { status: "rejected" },
        { new: true }
    )

    if (!event) {
        const error = new Error("Evento não encontrado")
        error.statusCode = 404
        throw error
    }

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
