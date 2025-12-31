const db = require('../database/database.js');
const bcrypt = require('bcryptjs');

async function createUser({ username, email, password }) {
    const passwordHash = await bcrypt.hash(password, 10);

    const sql = `INSERT INTO TAB_USER (USER_NAME, USER_EMAIL, USER_PASSWORD) VALUES (?, ?, ?)`;

    return new Promise((resolve, reject) => {
        db.run(sql, [username, email, passwordHash], function (err) {
            if (err) {
                console.error('Erro ao inserir usuário:', err.message);
                reject(err);
            } else {
                resolve({ id: this.lastID, username: username, email: email });
            }
        });
    });
}

function findUserByEmail(email) {
    const sql = `SELECT * FROM TAB_USER WHERE USER_EMAIL = ?`;

    return new Promise((resolve, reject) => {
        db.get(sql, [email], (err, row) => {
            if (err) {
                console.error('Erro ao buscar usuário:', err.message);
                reject(err);
            } else {
                resolve(row); 
            }
        });
    });
}

module.exports = {
    createUser,
    findUserByEmail
};