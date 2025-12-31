const API_URL = 'http://localhost:3000';
//Remove above if it doesn't work
$(document).ready(function() {
   
    $('#cancelbtn').on('click', function(e) {
        e.preventDefault();
        window.location.href = '../painelPrincipal.html';
    });

});

       async function newCar() {
            const carId = document.getElementById('car-id').value;

            const carData = {
                placa: document.getElementById('placa').value,
                marca: document.getElementById('marca').value,
                modelo: document.getElementById('modelo').value,
                ano: document.getElementById('ano').value,
                descricao: document.getElementById('descricao').value  || null ,
                disponivel: document.getElementById('disponivel').checked.toString(),
                automatico: document.getElementById('automatico').checked.toString(),
            };
            //Added on 11/11
            const filesToUpload = document.getElementById('fotos').files;

            if (!carData.placa || !carData.marca || !carData.modelo || !carData.ano) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            //Added on 11/11
            const formData = new FormData();
            for (const key in carData) {
            formData.append(key, carData[key]);
            }    

            for (let i = 0; i < filesToUpload.length; i++) {
            formData.append('fotos', filesToUpload[i]); 
            }

            try {
                let response;
                if (carId) {
                    //UPDATE 
                    response = await fetch(`${API_URL}/api/available-cars/${carId}`, {
                        method: 'PUT',
                        body: formData
                    });
                    if (!response.ok) throw new Error('Não foi possivel atualizar o carro.');

                } else {
                    //CREATE
                    response = await fetch(`${API_URL}/api/available-cars`, {
                        method: 'POST',
                        body: formData
                    });
                    if (!response.ok) throw new Error('Não foi possível adicionar o carro.');
                }

                alert('Carro salvo com sucesso!');
                window.location.href = '../painelPrincipal.html';
                //clearForm();
                //was load my cards
                //loadCars(); 

            } catch (error) {
                console.error('Erro ao salvar:', error);
                alert(`Erro: ${error.message}`);
            }
        }