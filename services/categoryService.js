import mongoose from "mongoose"
import Categories from "../models/Categories.js"

const registerCategory = async (data) => {
    const { name, description } = data

    if (!name || typeof name !== "string" || !name.trim()) {
        const error = new Error("Nome da categoria é obrigatório")
        error.statusCode = 400
        throw error
    }

    const categoryExists = await Categories.findOne({
        name: name.trim()
    }).collation({ locale: "pt", strength: 2 })

    if (categoryExists) {
        const error = new Error("Categoria já cadastrada")
        error.statusCode = 400
        throw error
    }

    const category = await Categories.create({
        name: name.trim(),
        description,
        active: true
    })

    return category
}

const allCategories = async () => {
    return Categories.find({
        active: true
    })
}

const categoryByName = async (name) => {
    const categories = await Categories.find({
        name: { $regex: name, $options: "i" },
        active: true
    })

    return categories
}

const updateCategory = async (id, data) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID da categoria inválido")
        error.statusCode = 400
        throw error
    }

    const category = await Categories.findById(id)

    if (!category) {
        const error = new Error("Categoria não encontrada")
        error.statusCode = 404
        throw error
    }

    const { name, description } = data

    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            const error = new Error("Nome da categoria inválido")
            error.statusCode = 400
            throw error
        }

        const categoryExists = await Categories.findOne({
            name: name.trim(),
            _id: { $ne: id }
        }).collation({ locale: "pt", strength: 2 })

        if (categoryExists) {
            const error = new Error("Categoria já cadastrada")
            error.statusCode = 400
            throw error
        }

        category.name = name.trim()
    }

    if (description !== undefined) category.description = description

    await category.save()

    return category
}

const deleteCategory = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        const error = new Error("ID da categoria inválido")
        error.statusCode = 400
        throw error
    }

    const category = await Categories.findById(id)

    if (!category) {
        const error = new Error("Categoria não encontrada")
        error.statusCode = 404
        throw error
    }

    category.active = false

    await category.save()

    return category
}

export default {
    registerCategory,
    allCategories,
    categoryByName,
    updateCategory,
    deleteCategory
}