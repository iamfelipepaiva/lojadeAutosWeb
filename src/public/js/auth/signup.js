$(document).ready(function() {
    $('#signup-form').on('submit', async function(e) {
        e.preventDefault(); 

        const nome = $('#nome').val();
        const email = $('#email').val();
        const senha = $('#senha').val();

        try {
            const response = await $.ajax({
                type: 'POST',
                url: '/api/signup', 
                contentType: 'application/json',
                data: JSON.stringify({ nome, email, senha }), 
            });

            const result = await Swal.fire({
                title: 'Cadastro realizado com sucesso!',
                text: response.message, 
                icon: 'success',
                confirmButtonText: 'Ok'
            });
            
            if (result.isConfirmed) {
                window.location.href = './login.html';
            }

        } catch (error) {
            const errorMessage = error.responseJSON ? error.responseJSON.message : 'Erro ao conectar-se ao servidor.';
            Swal.fire({
                title: 'Erro!',
                text: errorMessage,
                icon: 'error',
                confirmButtonText: 'Tentar Novamente'
            });
        }
    });
});