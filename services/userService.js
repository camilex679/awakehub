import User from "../models/User.js"
import mongoose from "mongoose"

const allUsers = async () => {
    return User.find()
}

const findUserById = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID inválido")
        error.statusCode = 400
        throw error
    }

    const user = await User.findById(id)

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}

const findUserByName = async (name) => {
    const users = await User.find({
        name: { $regex: name, $options: "i" }
    })

    if (users.length === 0) {
        const error = new Error("Nenhum usuário encontrado")
        error.statusCode = 404
        throw error
    }

    return users
}

const updateUser = async (id, data, userId, role) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID inválido")
        error.statusCode = 400
        throw error
    }

    if (id.toString() !== userId.toString() && role !== "admin") {
        const error = new Error("Você não pode atualizar este usuário")
        error.statusCode = 403
        throw error
    }

    const { name, email } = data

    if (email) {
        const emailExists = await User.findOne({
            email,
            _id: { $ne: id }
        })

        if (emailExists) {
            const error = new Error("Email já utilizado")
            error.statusCode = 400
            throw error
        }
    }

    const updates = {}

    if (name !== undefined) updates.name = name
    if (email !== undefined) updates.email = email

    const user = await User.findByIdAndUpdate(
        id,
        updates,
        {
            new: true,
            runValidators: true
        }
    )

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}

const deleteUser = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID inválido")
        error.statusCode = 400
        throw error
    }

    const user = await User.findByIdAndUpdate(
        id,
        { active: false },
        { new: true }
    )

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}

export default {
    allUsers,
    findUserById,
    findUserByName,
    updateUser,
    deleteUser
}