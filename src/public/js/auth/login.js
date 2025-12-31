$(document).ready(function() {
    $('#login-form').on('submit', async function(e) {
        e.preventDefault(); 

        const email = $('#email').val();
        const senha = $('#senha').val();

        try {
            const response = await $.ajax({
                type: 'POST',
                url: '/api/login', 
                contentType: 'application/json',
                data: JSON.stringify({ email, senha }),
            });

            if (response.user) {
                localStorage.setItem('user', JSON.stringify(response.user));
            }

            await Swal.fire({
                title: 'Acesso concedido!',
                text: response.message,
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });

            window.location.href = '/painelPrincipal.html';

        } catch (error) {
            localStorage.removeItem('user');
            
            const errorMessage = error.responseJSON ? error.responseJSON.message : 'Erro na conexão com o servidor.';
            Swal.fire({
                title: '',
                text: errorMessage,
                icon: 'error',
                confirmButtonText: 'Tentar Novamente'
            });
        }
    });
});