import userService from "../services/userService.js"

const allUsers = async (req, res, next) => {
    try {
        const users = await userService.allUsers()

        return res.status(200).json({
            message: "Usuários encontrados com sucesso",
            total: users.length,
            data: users
        })

    } catch (error) {
        next(error)
    }
}

const findUserById = async (req, res, next) => {
    try {
        const user = await userService.findUserById(req.params.id)

        return res.status(200).json({
            message: "Usuário encontrado com sucesso",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const findUserByName = async (req, res, next) => {
    try {
        const users = await userService.findUserByName(req.params.name)

        return res.status(200).json({
            message: "Usuários encontrados com sucesso",
            total: users.length,
            data: users
        })

    } catch (error) {
        next(error)
    }
}

const updateUser = async (req, res, next) => {
    try {
        const user = await userService.updateUser(
            req.params.id,
            req.body,
            req.user._id,
            req.user.role
        )

        return res.status(200).json({
            message: "Usuário atualizado com sucesso",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const deleteUser = async (req, res, next) => {
    try {
        const user = await userService.deleteUser(req.params.id)

        return res.status(200).json({
            message: "Usuário desativado com sucesso",
            data: user
        })

    } catch (error) {
        next(error)
    }
}

export default {
    allUsers,
    findUserById,
    findUserByName,
    updateUser,
    deleteUser
}