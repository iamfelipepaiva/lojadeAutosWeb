const userModel = require('../models/carModel');
const fs = require('fs');
const path = require('path');

function deleteTempFiles(files) {
    if (files && files.length > 0) {
        files.forEach(file => {
            // Use fs.unlinkSync or fs.promises.unlink for reliable execution flow
            fs.unlink(file.path, (err) => { // Using the original asynchronous version
                if (err) {
                    // Crucial: Log the error code to diagnose permission/path problems
                    console.error(`Falha ao deletar ${file.path}. Código de erro: ${err.code}`);
                    // Example error codes: 'ENOENT' (file not found), 'EPERM' (permission denied)
                } else {
                    console.log('Arquivo temporário deletado com sucesso:', file.path);
                }
            });
        });
    }
}

// Certifique-se de que 'fs' está importado no topo do arquivo do seu controller
// const fs = require('fs'); 

async function addCar(req, res) {
    
    const { placa, marca, modelo, ano, descricao, disponivel, automatico } = req.body;
    const fotos = req.files; // Multer coloca o array de arquivos aqui

    // Validação simples (se os campos de texto estão ok)
    if (!placa || !marca || !modelo || !ano || !disponivel || !automatico) {
        // 1. Limpeza Imediata na Falha de Validação
        deleteTempFiles(req.files); 
        return res.status(400).json({ message: 'Os campos placa, marca, modelo, ano, disponível e automático devem ser preenchidos.' });
    }

    // Prepara os dados das fotos para serem salvos no banco de dados.
    const caminhosDasFotos = fotos.map(file => file.path); 

    try {
        // Passando os dados para o model, incluindo as fotos
        const newCar = await carModel.createCar({ 
            placa: placa,
            marca: marca,
            modelo: modelo,
            ano: ano,
            descricao: descricao || null,
            disponivel: disponivel,
            automatico: automatico,
            // Passando os caminhos das fotos para o model
            fotos: caminhosDasFotos 
        });
        
        // Se você não planeja usar os arquivos na pasta 'uploads/' para servir imagens
        // (por exemplo, se você os moveu para AWS S3 dentro do carModel.createCar), 
        // adicione 'deleteTempFiles(req.files);' aqui também.
        
        res.status(201).json({ 
            message: 'Carro cadastrado com sucesso!', 
            car: newCar 
        });

    } catch (error) {
        
        // 2. Limpeza na Falha de Banco de Dados ou Erro Interno
        deleteTempFiles(req.files); 
        
        if (error.code === 'SQLITE_CONSTRAINT') {
            return res.status(409).json({ message: 'Carro já cadastrado. Tente novamente.' });
        }
        
        res.status(500).json({ message: 'Erro interno do servidor.', error: error.message });
    }
}


module.exports = {
    addCar: addCar
};