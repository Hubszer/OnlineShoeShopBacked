const UserModel = require('../models/userModel');


async function listUsers(req, res) {
    try {
        const users = await UserModel.getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Błąd serwera' });
    }
}

async function register(req, res) {
    const { username, password, email, name, surname } = req.body;
    try {
        const existingUser = await UserModel.getUserByUsername(username);
        if (existingUser) {
            return res.status(400).json({ message: 'Użytkownik już istnieje' });
        }

        await UserModel.addUser(username, password, email, name, surname);

        res.status(201).json({ message: 'Rejestracja zakończona sukcesem' });
    } catch (error) {
        res.status(500).json({ message: 'Błąd rejestracji. Spróbuj ponownie.' });
    }
}

async function login(req, res) {
    const { username, password } = req.body;

    try {
        const user = await UserModel.getUserByUsername(username);
        if (!user || user.password !== password) {
            return res.status(400).json({ message: 'Nieprawidłowe dane logowania' });
        }

        return res.status(200).json({ user, message: 'Zalogowano pomyślnie' });
    } catch (error) {
        res.status(500).json({ message: 'Błąd logowania. Spróbuj ponownie.' });
    }
}


async function logout(req, res) {
    try {
        res.status(200).json({ message: 'Wylogowano pomyślnie' });
    } catch (error) {
        res.status(500).json({ message: 'Błąd wylogowywania. Spróbuj ponownie.' });
    }
}

function logoutForm(req, res) {
    res.render('logout');
}

function registerForm(req, res) {
    res.render('reg');
}

function loginForm(req, res) {
    res.render('login');
}

async function editProfile(req, res) {
    const { userId, username, password, email, name, surname } = req.body;

    try {
        const existingUser = await UserModel.getUserByUsername(username);
        if (existingUser && existingUser.id !== userId) {
            return res.status(400).json({ message: 'Nazwa użytkownika jest już zajęta' });
        }

        await UserModel.updateUserProfile(userId, { username, password, email, name, surname });

        res.status(200).json({ message: 'Profil został pomyślnie zaktualizowany' });
    } catch (error) {
        res.status(500).json({ message: 'Błąd podczas edytowania profilu. Spróbuj ponownie.' });
    }
}

module.exports = {
    register,
    login,
    logout,
    listUsers,
    registerForm,
    loginForm,
    logoutForm,
    editProfile
};
