import Ministry from "../models/Ministry.js"
import User from "../models/User.js"


const registerMinistry = async (data) => {

    const { name, responsibleUser, type, address, phone, neighborhood, responsiblePosition } = data

    if (!name || !address || !type || !responsibleUser || !neighborhood || !phone || !responsiblePosition) {
        throw new Error("Todos os campos são obrigatórios")
    };

    const ministryExists = await Ministry.findOne({ address })

    if (ministryExists) {
        throw new Error("Já existe um ministério com este endereço")
    };

    const userResponsible = await User.findOne({ email: responsibleUser });

    if (!userResponsible) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    };

    const ministry = await Ministry.create({
        name,
        responsibleUser: userResponsible.email,
        responsiblePosition,
        type,
        address,
        phone,
        neighborhood,

    });

    return ministry

}

const approvedMinistries = async () => {

    const ministries = await Ministry.find({
        status: "approved",
        active: true
    })

    return ministries

}

const showByName = async (name) => {

    const ministry = await Ministry.findOne({
        name: { $regex: `^${name}$`, $options: "i" },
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

const myMinistry = async (userId) => {

    const ministry = await Ministry.findOne({
        responsibleUser: userId,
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
    const ministry = await Ministry.findByIdAndUpdate({
        id, data,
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

const deleteMinistry = async (id) => {
    const ministry = await Ministry.findByIdAndDelete(id)

    if (!ministry) {
        const error = new Error("MInistério não encontrado")
        error.statusCode = 404
        throw error
    }

    return ministry
}

const approveMinistry = async (id) => {
    const ministry = await Ministry.findById(id)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    if (ministry.status !== "pending") {
        const error = new Error("Este ministério não está pendente")
        error.statusCode = 400
        throw error
    }

    const user = await User.findById(ministry.responsibleUser)

    if (!user) {
        const error = new Error("Usuário responsável não encontrado")
        error.statusCode = 404
        throw error
    }

    ministry.status = "approved"
    await ministry.save()

    user.role = "organizer"
    await user.save()

    return ministry
}


const pendingMinistries = async () => {
    return await Ministry.find({
        status: "pending",
        active: true
    })
}

const rejectMinistry = async (id) => {
    const ministry = await Ministry.findById(id)

    if (!ministry) {
        const error = new Error("Ministério não encontrado")
        error.statusCode = 404
        throw error
    }

    if (ministry.status !== "pending") {
        const error = new Error("Este ministério não está pendente")
        error.statusCode = 400
        throw error
    }

    ministry.status = "rejected"
    await ministry.save()

    return ministry
}
export default {

    registerMinistry,
    approvedMinistries,
    showByName,
    myMinistry,
    updateMinistries,
    deleteMinistry,
    approveMinistry,
    pendingMinistries,
    rejectMinistry


}