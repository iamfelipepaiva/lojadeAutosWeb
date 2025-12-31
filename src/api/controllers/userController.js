const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs'); // Importar bcrypt para o login

// Função de signup atualizada para corresponder ao formulário (nome, email, senha)
async function signup(req, res) {
    // Os nomes dos campos vêm do atributo 'name' no HTML (signup.html)
    const { nome, email, senha } = req.body;

    // Validação simples
    if (!nome || !email || !senha) {
        // Esta é a nova mensagem de erro
        return res.status(400).json({ message: 'Nome, email e senha são obrigatórios.' });
    }

    try {
        // Passamos os dados para o model
        const newUser = await userModel.createUser({ 
            username: nome, // 'nome' do formulário vai para 'USER_NAME'
            email: email, 
            password: senha 
        });
        
        res.status(201).json({ 
            message: 'Usuário cadastrado com sucesso!', 
            user: newUser 
        });

    } catch (error) {
        // Este erro ocorre se uma constraint UNIQUE for violada (ex: email ou nome de usuário já existe)
        if (error.code === 'SQLITE_CONSTRAINT') {
            return res.status(409).json({ message: 'Email ou usuário já existente. Tente novamente.' });
        }
        
        res.status(500).json({ message: 'Erro interno do servidor.', error: error.message });
    }
}

// Função de login
async function login(req, res) {
    // Os nomes vêm do 'name' no login.html
    const { email, senha } = req.body;

    // 1. Validação simples
    if (!email || !senha) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    try {
        // 2. Buscar o usuário no banco de dados pelo email
        const user = await userModel.findUserByEmail(email);

        // 3. Verificar se o usuário existe
        if (!user) {
            // Usamos 401 (Não autorizado) para não informar ao atacante se o email existe ou não
            return res.status(401).json({ message: 'Acesso negado. Usuário inválido.' });
        }

        // 4. Comparar a senha enviada com o hash salvo no banco
        const isMatch = await bcrypt.compare(senha, user.USER_PASSWORD);

        // 5. Verificar se a senha bate
        if (!isMatch) {
            return res.status(401).json({ message: 'Acesso negado. Senha inválida.' });
        }

        // 6. Login bem-sucedido
        // (Em um app real, aqui você criaria um token JWT e o enviaria de volta)
        res.status(200).json({ 
            message: '',
            user: {
                id: user.USER_ID,
                nome: user.USER_NAME,
                email: user.USER_EMAIL
            }
        });

    } catch (error) {
        res.status(500).json({ message: 'Erro interno do servidor.', error: error.message });
    }
}


module.exports = {
    signup,
    login // Exporta a nova função
};