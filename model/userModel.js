import db from '../database/connection.js'

export const getAllUsers = async () => {
  const users = await db.all(`SELECT * FROM users`)
  return users
}

export const insertUser = async (name, age) => {
  await db.run(`INSERT INTO users (name, age) VALUES(?,?)`, [name, age])
}

export const updateUserById = async (name, age, id) => {
  await db.run(`UPDATE users SET name=?, age=? WHERE id=? `, [name, age, id])
}

export const deleteUserById = async id => {
  await db.run(`DELETE FROM users WHERE id=?`, [id])
}
