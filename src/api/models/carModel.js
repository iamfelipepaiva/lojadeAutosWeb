const db = require('../database/database.js');

async function createCar({ placa, marca, modelo, ano, descricao, disponivel, automatico, fotos }) {

    // 1. SQL para inserir os dados básicos do carro
    const sqlCar = `INSERT INTO TAB_CARS (PLACA, MARCA, MODELO, ANO, DESCRICAO, DISPONIVEL, AUTOMATICO) VALUES (?, ?, ?, ?, ?, ?, ?)`;

    return new Promise((resolve, reject) => {
        // Inicia a inserção do carro
        db.run(sqlCar, [placa, marca, modelo, ano, descricao, disponivel, automatico], function (err) {
            if (err) {
                console.error('Erro ao cadastrar carro:', err.message);
                return reject(err);
            }
            
            const carId = this.lastID; // ID do carro recém-criado
            
            // Se não houver fotos, resolve a promessa apenas com os dados do carro.
            if (!fotos || fotos.length === 0) {
                 return resolve({ id: carId, placa, marca, modelo, ano, descricao, disponivel, automatico, fotos: [] });
            }

            // 2. Preparar e executar as inserções de fotos
            const sqlPhoto = `INSERT INTO TAB_FOTOS (CAR_ID, CAMINHO) VALUES (?, ?)`;
            let photosInsertedCount = 0;
            let photosError = null;

            // Executa inserções para cada foto
            fotos.forEach(caminho => {
                db.run(sqlPhoto, [carId, caminho], function (errPhoto) {
                    if (errPhoto) {
                        // Se ocorrer um erro, registra e continua para tentar limpar a transação (em um caso real, usaríamos transações)
                        console.error('Erro ao cadastrar foto:', errPhoto.message);
                        photosError = errPhoto;
                    }

                    photosInsertedCount++;

                    // Se todas as inserções de foto terminaram, resolve ou rejeita
                    if (photosInsertedCount === fotos.length) {
                        if (photosError) {
                            // Se houve erro em alguma foto, rejeita (o Controller fará a limpeza)
                            reject(photosError);
                        } else {
                            // Sucesso total
                            resolve({ id: carId, placa, marca, modelo, ano, descricao, disponivel, automatico, fotos: fotos });
                        }
                    }
                });
            });
        });
    });
}

module.exports = {
    createCar
};