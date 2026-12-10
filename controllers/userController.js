import userService from "../services/userService.js"

const allUsers = async (req, res, next) => {

    try {
        const user = await userService.allUsers()

        res.status(200).json({
            message: "Usuários encontrados com sucesso",
            total: user.length,
            data: user
        })

    } catch (error) {
        next(error)

    }
}

const findUserById = async (req, res, next) => {

    try {
        const user = await userService.findUserById(req.params.id)

        res.status(200).json({
            message: "Usuário encontrado com sucesso",
            data: user

        })

    } catch (error) {
        next(error)
    }
}

const findUserByName = async (req, res, next) => {

    try {
        const user = await userService.findUserByName(req.params.name)

        res.status(200).json({
            message: "Usuário encontrado com sucesso",
            total: user.length,
            data: user
        })

    } catch (error) {
        next(error)
    }
}

const updateUser = async (req, res, next) => {
    try {
        const user = await userService.updateUser(req.params.id, req.body)

        res.status(200).json({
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

        res.status(200).json  ({
            message: "Usuário deletado com sucesso",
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