$(document).ready(function() {
    $('.btn-neon').click(function(){
        alert('Bem-vindo(a) ao universo GamerTech!');
    });

    $('#formLogin').submit(function(e){
        e.preventDefault();
        alert('Login realizado com sucesso!');
    });
});