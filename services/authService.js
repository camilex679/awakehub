import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/User.js"


const register = async (data) => {

    const { name, email, password } = data

    if (!name || !email || !password) {
        throw new Error("Nome, email e senha são obrigatórios")
    }

    const userExists = await User.findOne({ email })

    if (userExists) {
        throw new Error("Já existe um usuário com este email")
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user",
        active: true
    })

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        active: user.active
    }
}


const login = async (data) => {

    const { email, password } = data

    if (!email || !password) {
        throw new Error("Email e senha são obrigatórios")
    }

    const user = await User.findOne({ email }).select("+password")

    if (!user) {
        throw new Error("Email ou senha inválidos")
    }

    if (user.active === false) {
        throw new Error("Usuário inativo")
    }

    const passwordIsCorrect = await bcrypt.compare(
        password,
        user.password
    )

    if (!passwordIsCorrect) {
        throw new Error("Email ou senha inválidos")
    }

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    )

    return {
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            active: user.active
        },
        token
    }
}


export default {
    register,
    login
}