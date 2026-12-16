const fs = require('fs'); // File System
const { text } = require('stream/consumers');

// const filePath = require("./arquivos/texto-web.txt")
const showArgs = process.argv; // informa o caminho de cada elemento exibido no terminal.
const filePath = showArgs[2];

fs.readFile(filePath, 'utf-8', (err, texto) => {
    try {
        if(err) throw err;
        console.log(err)
        contaPalavras(texto);
    } catch(err) {
        if(err.code === 'ENOENT') console.log('Caminho do arquivo não informado corretamente.');
        else console.log('outro erro');
    }
})

function contaPalavras(texto){
    const paragrafo = extraiParagrafos(texto)
    const contagem = paragrafo.flatMap((paragrafo) => {
        if(!paragrafo) return [];
        return verificaPalavrasRepetidas(paragrafo)
    })
    console.log(contagem);
}

function extraiParagrafos(texto){
    return texto.toLowerCase().split('\r\n')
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