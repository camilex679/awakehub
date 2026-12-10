import User from "../models/User.js"
import bcrypt from "bcryptjs"

const allUsers = async () => {
  return User.find()
}

const findUserById = async (id) => {

    const user = await User.findById(id);

  if (!user) {
    const error = new Error("Usuário não encontrado")
    error.statusCode = 404
    throw error
  }
  return user
}

const findUserByName = async (name) =>  {
    const user = await User.find({
        name: { $regex: name, $options: "i" }
    });

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}

 const updateUser = async (id, data) => {
    const user = await User.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    })

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode = 404
        throw error
    }

    return user
}

const deleteUser = async (id) => {
    const user = await User.findByIdAndDelete(id)

    if (!user) {
        const error = new Error("Usuário não encontrado")
        error.statusCode =  404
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