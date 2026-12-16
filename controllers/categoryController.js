import categoryService from "../services/categoryService.js"

const registerCategory = async (req, res, next) => {
    try {
        const category = await categoryService.registerCategory(req.body)

        res.status(201).json({
            message: "Categoria cadastrada com sucesso",
            data: category
        })

    } catch (error) {
        next(error)
    }
}

const allCategories = async (req, res, next) => {
    try {
        const categories = await categoryService.allCategories()

        res.status(200).json({
            message: "Categorias encontradas com sucesso",
            total: categories.length,
            data: categories
        })

    } catch (error) {
        next(error)
    }
}

const categoryByName = async (req, res, next) => {
    try {
        const categories = await categoryService.categoryByName(req.params.name)

        res.status(200).json({
            message: "Categorias encontradas com sucesso",
            total: categories.length,
            data: categories
        })

    } catch (error) {
        next(error)
    }
}

const updateCategory = async (req, res, next) => {
    try {
        const category = await categoryService.updateCategory(req.params.id, req.body)

        res.status(200).json({
            message: "Categoria atualizada com sucesso",
            data: category
        })

    } catch (error) {
        next(error)
    }
}

const deleteCategory = async (req, res, next) => {
    try {
        const category = await categoryService.deleteCategory(req.params.id)

        res.status(200).json({
            message: "Categoria desativada com sucesso",
            data: category
        })

    } catch (error) {
        next(error)
    }
}

export default {
    registerCategory,
    allCategories,
    categoryByName,
    updateCategory,
    deleteCategory
}