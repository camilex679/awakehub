
import Ministry from "../models/Ministry.js"

const registerMinistry = async (data, userId) => {
    const ministry = new Ministry({
        ...data,
        responsibleUser: userId,
        status: "pending",
        active: true
    })

    await ministry.save()

    return ministry
}

const approvedMinistries = async () => {
    return await Ministry.find({
        status: "approved",
        active: true
    })
}

const pendingMinistries = async () => {
    return await Ministry.find({
        status: "pending",
        active: true
    })
}

const ministryById = async (id) => {
    const ministry = await Ministry.findOne({
        _id: id,
        status: "approved",
        active: true
    })

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    return ministry
}

const ministryByName = async (name) => {
    const ministry = await Ministry.findOne({
        name: { $regex: name, $options: "i" },
        status: "approved",
        active: true
    })

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    return ministry
}

const updateMinistries = async (id, data) => {
    const ministry = await Ministry.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    return ministry
}

const approveMinistry = async (id) => {
    const ministry = await Ministry.findByIdAndUpdate(
        id,
        { status: "approved" },
        { new: true }
    )

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    return ministry
}

const rejectMinistry = async (id) => {
    const ministry = await Ministry.findByIdAndUpdate(
        id,
        { status: "rejected" },
        { new: true }
    )

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    return ministry
}

const ministryByResponsible = async (userId) => {
    return await Ministry.find({
        responsibleUser: userId,
        active: true
    })
}

export default {
    registerMinistry,
    approvedMinistries,
    pendingMinistries,
    ministryById,
    ministryByName,
    updateMinistries,
    approveMinistry,
    rejectMinistry,
    ministryByResponsible
}
