import {
  getAllUsers,
  insertUser,
  updateUserById,
  deleteUserById,
} from '../model/userModel.js'

export const getUsers = async (req, res) => {
  try {
    const { id } = req.query
    let users = await getAllUsers()

    if (id) {
      users = users.filter(user => user.id == id)
    }

    return res.status(200).json({
      users,
    })
  } catch (error) {
    return res.status(500).json({
      error: error,
    })
  }
}
export const createUser = async (req, res) => {
  try {
    const { name, age } = req.body

    if (!name || !age) {
      return res.status(400).json({
        error: 'Há campos ausentes.',
      })
    }

    await insertUser(name, age)
    return res.status(201).json({
      message: `O usuário ${name} foi criado.`,
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    })
  }
}

export const updateUser = async (req, res) => {
  try {
    const { name, age, id } = req.body

    if (!name || !age || !id) {
      return res.status(400).json({
        error: 'Há campos ausentes.',
      })
    }

    await updateUserById(name, age, id)
    return res.status(200).json({
      message: `Usuário atualizado com sucesso.`,
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    })
  }
}

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params

    if (!id) {
      return res.status(400).json({
        error: 'Há campos ausentes.',
      })
    }

    await deleteUserById(id)
    return res.status(200).json({
      message: `Usuário deletado com sucesso.`,
    })
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    })
  }
}
