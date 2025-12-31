$(document).ready(function() {
   
    $('#logoutbtn').on('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('user');
        window.location.href = '../home.html';
    });

});

