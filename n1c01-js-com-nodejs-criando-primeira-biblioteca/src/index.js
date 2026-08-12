const fs = require('fs'); // File System
const { text } = require('stream/consumers');

// const filePath = require("./arquivos/texto-web.txt")
const showArgs = process.argv; // informa o caminho de cada elemento exibido no terminal.
const filePath = showArgs[2];

fs.readFile(filePath, 'utf-8', (err, texto) => {
    quebraEmParagrafos(texto)
    // verificaPalavrasRepetidas(texto)
})

function quebraEmParagrafos(texto) {
    const paragrafos = texto.toLowerCase().split('\r\n')
    const contagem = paragrafos.flatMap((paragrafo) => {
        if(!paragrafo) return [];
        return verificaPalavrasRepetidas(paragrafo)
    })
    // .filter(paragrafo => paragrafo).map(paragrafo => { })
    console.log(contagem);
}

function limpaPalavras(palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

function verificaPalavrasRepetidas(texto) {
    const listaDePalavras = texto.split(' ')
    const resultado = {}

    listaDePalavras.forEach(palavra => {
        if (palavra.length >= 3) {
            const palavraLimpa = limpaPalavras(palavra)
            resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1
        }
    });

    return resultado;
}