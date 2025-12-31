const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.resolve(__dirname, '..', '..', '..', 'banco.db');

// Cria e conecta ao banco de dados
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados SQLite:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite (banco.db).');

        db.serialize(() => {
            db.run(`PRAGMA foreign_keys = ON;`, (pragmaErr) => {
            if (pragmaErr) {
            console.error('Erro ao ativar chaves estrangeiras:', pragmaErr.message);
            } else {
             console.log('Chaves estrangeiras do SQLite ativadas.');
            }
            });
            // 1. Create TAB_USER
            db.run(`
                CREATE TABLE IF NOT EXISTS TAB_USER (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    USER_NAME TEXT NOT NULL,
                    USER_EMAIL TEXT UNIQUE NOT NULL,
                    USER_PASSWORD TEXT NOT NULL
                )
            `, (err) => {
                if (err) {
                    console.error('Erro ao criar tabela TAB_USER:', err.message);
                } else {
                    console.log('Tabela TAB_USER pronta para uso.');
                }
            });

            // 2. Create TAB_CARS (with trailing comma removed)
            db.run(`
                CREATE TABLE IF NOT EXISTS TAB_CARS (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    PLACA TEXT UNIQUE NOT NULL,
                    MARCA TEXT NOT NULL,
                    MODELO TEXT NOT NULL,
                    ANO TEXT NOT NULL,
                    DESCRICAO TEXT,
                    DISPONIVEL TEXT NOT NULL,
                    AUTOMATICO TEXT NOT NULL
                )
            `, (err) => {
                if (err) {
                    console.error('Erro ao criar tabela TAB_CARS:', err.message);
                } else {
                    console.log('Tabela TAB_CARS pronta para uso.');
                }
            });

            db.run(`
                CREATE TABLE IF NOT EXISTS TAB_FOTOS (
                    ID INTEGER PRIMARY KEY AUTOINCREMENT,
                    CAR_ID INTEGER NOT NULL,
                    CAMINHO TEXT NOT NULL,
                    FOREIGN KEY(CAR_ID) REFERENCES TAB_CARS(id) ON DELETE CASCADE
                )
            `, (err) => {
                if (err) {
                    console.error('Erro ao criar tabela TAB_FOTOS:', err.message);
                } else {
                    console.log('Tabela TAB_FOTOS pronta para uso.');
                }
            });
        });
    }
});

module.exports = db;