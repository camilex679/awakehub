 import authService from "../services/authService.js"

 const register = async (req, res, next) => {
   try {
        const user = await authService.register(req.body)

        res.status(201).json ({
        message: "usuário registrado com sucesso",
        data: user
         })

     } catch (error) {
         next (error)
     }
 }

 const login = async (req, res, next) => {
     try {
         const result = await  authService.login(req.body)

         res.status(200).json({
             message: "Login realizado com sucesso",
             data: result
         })

     } catch (error) {
         next(error)
     }
 }

const me = async (req, res, next) => {
    try {
        res.status(200).json({
            message: "Usuário autenticado",
            data: req.user
        })
    } catch (error) {
        next(error)
    }
}



export default {
    register,
    login,
    me
 }
