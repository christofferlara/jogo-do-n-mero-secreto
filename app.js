let listaDeNumerosSorteados = []
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();//guarda e chama a função  do numero aleátorio que foi digita, lembrando que precisa do 'return'
let tentativas = 1;

function exibirTextoNaTela(tag, texto){ //função que junta tag e texto que fazer chamada mais adiante
let campo = document.querySelector(tag);// esse comando importa a tag do index.html
campo.innerHTML = texto;//como nome diz "InnerHTML", insere o texto no campo
responsivevoice.speake(texto, 'Brazilian Portuguese female',{rate:1.2});

}

function exibirMensagemInicial(){

    exibirTextoNaTela('h1', 'Jogo do número secreto');//chamada da função, tag e texto
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');//chamada da função, tag e texto
}

    exibirMensagemInicial();




function verificarChute(){ // função verifica chute(Obs: não é chamada, somente uma função de verificação)
    let chute = document.querySelector('input').value;//importa a entrada do usuário, o .value pega somente o valor que foi digitado
    
    if(chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Você acertou! Parabéns!!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if (chute > numeroSecreto){
            exibirTextoNaTela('p', 'Chute mais baixo!');
        }else{
            exibirTextoNaTela('p', 'Chute mais alto');
        }
        tentativas++
        limparCampo()
    }
    
}
//parseInt Para converter um numero inteiro
// (+ 1) desloca o intervalo de 1 a 10
//return serve para devolver um valor de uma função para o local onde ela foi chamada
function gerarNumeroAleatorio(){ // função para gerar número aleatório
    let numeroEscolhido = parseInt(Math.random() * 4 + 1); // match.randon para gerar um número aleatório(*10 para multiplicar o valor, pois os valores tem muitas casas decimais)
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista ==3);
        listaDeNumerosSorteados = [];

    if (listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    }else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
    
}


