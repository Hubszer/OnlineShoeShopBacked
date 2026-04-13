const db = require('../config');


async function getAllUsers() {
    try {
        const [rows] = await db.query('SELECT * FROM users');
        return rows;
    } catch (error) {
        throw error;
    }
}

async function addUser(username, password, email, name, surname) {
    try {
        const [result] = await db.query(
            'INSERT INTO users (username, password, email, name, surname) VALUES (?, ?, ?, ?, ?)',
            [username, password, email, name, surname]
        );
        return result;
    } catch (error) {
        throw error;
    }
}


async function getUserById(id) {
    try {
        const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    } catch (error) {
        throw error;
    }
}


async function updateUser(id, user) {
    const { username, password, email, name, surname } = user;
    try {
        await db.query(
            'UPDATE users SET username = ?, password = ?, email = ?, name = ?, surname = ? WHERE id = ?',
            [username, password, email, name, surname, id]
        );
    } catch (error) {
        throw error;
    }
}


async function deleteUser(id) {
    try {
        await db.query('DELETE FROM users WHERE id = ?', [id]);
    } catch (error) {
        throw error;
    }
}


async function getUserByUsername(username) {
    try {
        const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        return rows[0];
    } catch (error) {
        throw error;
    }
}


async function updateUserProfile(userId, updatedData) {
    try {
        const query = `
            UPDATE users
            SET username = ?, password = ?, email = ?, name = ?, surname = ?
            WHERE id = ?
        `;
        const [result] = await db.execute(query, [
            updatedData.username,
            updatedData.password,
            updatedData.email,
            updatedData.name,
            updatedData.surname,
            userId
        ]);

        return result;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    getAllUsers,
    addUser,
    getUserById,
    updateUser,
    deleteUser,
    getUserByUsername,
    updateUserProfile
};
