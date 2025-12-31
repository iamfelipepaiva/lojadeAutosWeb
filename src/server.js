const express = require('express');
const path = require('path');

require('./api/database/database.js');

// Importa as rotas
const apiRoutes = require('./api/routes/apiRoutes.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); 

// Rotas da API
app.use('/api', apiRoutes);

// Redireciona a rota raiz para sua página de login
app.get('/', (req, res) => {
    res.redirect('/home.html');
});

//below was myFavoriteCards - REMOVE IF IT DOESN'T WORK
let availableCars = [
    {
        id: 1,
        placa: 'FLP-1993',
        marca: 'General Motors',
        modelo: 'Omega',
        ano: '2000',
        descricao: 'Ótimo estado de conservação', 
        disponivel: "Sim",
        automatico: "Nao"
    }
];

let nextId = 2;

//Keep below if crud doesn't work
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});