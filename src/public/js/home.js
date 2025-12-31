$(document).ready(function() {
   
 $('#logoutbtn').on('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('user');
        window.location.href = '../auth/login.html';
    });

    $('#btnClick').on('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('user');
        window.location.href = '../auth/login.html';
    });

});


//Add and update
  async function addNewCar() {
            const carId = document.getElementById('car-id').value;

            const carData = {
                placa: document.getElementById('car-placa').value,
                marca: document.getElementById('card-marca').value,
                modelo: document.getElementById('card-modelo').value,
                disponivel: document.getElementById('card-disponivel').value,
                automatico: document.getElementById('card-automático').value || null, 
                descricao: document.getElementById('descricao').value 
            };
            
            if (!carData.placa || !carData.marca || !carData.modelo || !carData.disponivel || !carData.automatico || !carData.descricao ) {
                return;
            }

            try {
                let response;
                if (carId) {
                    //UPDATE 
                    response = await fetch(`${API_URL}/availablecars/${carId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(carData)
                    });
                    if (!response.ok) throw new Error('Falha ao atualizar dados do veículo.');

                } else {
                    //CREATE
                    response = await fetch(`${API_URL}/cars`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(carData)
                    });
                    if (!response.ok) throw new Error('Falha ao criar a carro.');
                    alert('Carro salvo com sucesso!');
                }
                
                clearForm();
                loadCars(); 

            } catch (error) {
                console.error('Erro ao salvar:', error);
                alert(`Erro: ${error.message}`);
            }
        }

        //DELETE
        async function deleteCar(id) {
            if (!confirm(`Tem certeza que deseja excluir o carro ID ${id}?`)) {
                return; 
            }

            try {
                const response = await fetch(`${API_URL}/cars/${id}`, {
                    method: 'DELETE'
                });

                if (!response.ok && response.status !== 204) {
                    throw new Error('Falha ao excluir o carro.');
                }
                
                alert('Carro excluído com sucesso!');
                loadCars();

            } catch (error) {
                console.error('Erro ao excluir:', error);
                alert(`Erro: ${error.message}`);
            }
        }

        async function editCar(id) {
    try {
       
        const response = await fetch(`${API_URL}/cars/${id}`);
        if (!response.ok) {
            throw new Error('Não foi possível encontrar os dados do carro para editar.');
        }
        const card = await response.json(); 

        document.getElementById('car-placa').value = car.placa;
        document.getElementById('car-marca').value = car.marca;
        document.getElementById('car-modelo').value = car.modelo;
        document.getElementById('car-disponivel').value = car.disponivel;
        document.getElementById('car-automatico').value = car.automatico;
        document.getElementById('car-descricao').value = car.descricao;
        
        const tabButton = document.getElementById('criar-tab');
        const tab = bootstrap.Tab.getOrCreateInstance(tabButton);
        tab.show();
        document.getElementById('crud-form').scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Erro ao popular formulário:', error);
        alert(`Erro: ${error.message}`);
    }
}

        
        function clearForm() {
            document.getElementById('car-id').value = '';
            document.getElementById('crud-form').reset();
        }


        window.onload = loadCars;