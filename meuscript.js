// function buscarEnderecoCompleto( cep ) {
//     fetch( 'https://viacep.com.br/ws/' + cep + '/json/' )
//         .then( resultado => resultado.json() )
//         .then( dados => {
//             console.log( 'CEP: ' + dados.cep )
//             console.log( 'Logradouro: ' + dados.logradouro )
//             console.log( 'Bairro: ' + dados.bairro )
//             console.log( 'Cidade: ' + dados.localidade )
//             console.log( 'Estado: ' + dados.uf )
//         } ) 
// }

// buscarEnderecoCompleto( "78555386" )

document.getElementById('botaoMostrarEndereco').addEventListener('click', function() {
    const cep = document.getElementById('cep').value;
    fetch('https://viacep.com.br/ws/' + cep + '/json/')
        .then(resultado => resultado.json())
        .then(dados => {    
            const endereco = 'CEP: ' + dados.cep + '<br>' +
                             'Logradouro: ' + dados.logradouro + '<br>' +
                             'Bairro: ' + dados.bairro + '<br>' +
                             'Cidade: ' + dados.localidade + '<br>' +
                             'Estado: ' + dados.uf;

            document.getElementById('enderecoCompleto').innerHTML = endereco;

            const bairro = document.getElementById('bairro');
            const cidade = document.getElementById('cidade');

            bairro.value = dados.bairro;
            cidade.value = dados.localidade;
        });
});