import Ministry from "../models/Ministry.js"

const registerMinistry = async (data, userId) => {
    const {
        name,
        description,
        type,
        neighborhood,
        address,
        phone,
        email,
        timeCult,
        socialMidia,
        responsiblePosition
    } = data

    const ministry = new Ministry({
        name,
        description,
        type,
        neighborhood,
        address,
        phone,
        email,
        timeCult,
        socialMidia,
        responsiblePosition,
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

const updateMinistries = async (id, data, userId, role) => {
    const ministry = await Ministry.findById(id)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    if (ministry.active === false) {
        const error = new Error("Ministério inativo")
        error.statusCode = 400
        throw error
    }

    if (role !== "admin" && String(ministry.responsibleUser) !== String(userId)) {
        const error = new Error("Você não tem permissão para atualizar este ministério")
        error.statusCode = 403
        throw error
    }

    const {
        name,
        description,
        type,
        neighborhood,
        address,
        phone,
        email,
        timeCult,
        socialMidia,
        responsiblePosition
    } = data

    if (name !== undefined) ministry.name = name
    if (description !== undefined) ministry.description = description
    if (type !== undefined) ministry.type = type
    if (neighborhood !== undefined) ministry.neighborhood = neighborhood
    if (address !== undefined) ministry.address = address
    if (phone !== undefined) ministry.phone = phone
    if (email !== undefined) ministry.email = email
    if (timeCult !== undefined) ministry.timeCult = timeCult
    if (socialMidia !== undefined) ministry.socialMidia = socialMidia
    if (responsiblePosition !== undefined) ministry.responsiblePosition = responsiblePosition

    await ministry.save()

    return ministry
}

const deleteMinistry = async (id) => {
    const ministry = await Ministry.findById(id)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    ministry.active = false

    await ministry.save()

    return ministry
}

const approveMinistry = async (id) => {
    const ministry = await Ministry.findById(id)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    if (ministry.active === false) {
        const error = new Error("Ministério inativo")
        error.statusCode = 400
        throw error
    }

    ministry.status = "approved"

    await ministry.save()

    return ministry
}

const rejectMinistry = async (id) => {
    const ministry = await Ministry.findById(id)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    if (ministry.active === false) {
        const error = new Error("Ministério inativo")
        error.statusCode = 400
        throw error
    }

    ministry.status = "rejected"

    await ministry.save()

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
    deleteMinistry,
    approveMinistry,
    rejectMinistry,
    ministryByResponsible
}