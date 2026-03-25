const displayContador = document.getElementById('contador');
const inputTexto = document.getElementById('campoTexto');
const displayChars = document.getElementById('numCaracteres');
const divParagrafos = document.getElementById('listaParagrafos');

let contagem = 0;

document.getElementById('btnInc').onclick = function() {
    contagem++;
    displayContador.innerText = contagem;
};

document.getElementById('btnDec').onclick = function() {
    if (contagem > 0) {
        contagem--;
        displayContador.innerText = contagem;
    } else {
        alert("O contador já está em zero!");
    }
};

inputTexto.oninput = function() {
    let texto = inputTexto.value.replace(/\s/g, ''); // tira espaços
    displayChars.innerText = texto.length;
};

inputTexto.onkeypress = function(evento) {
    if (evento.key === "Enter" && inputTexto.value !== "") {
        let p = document.createElement('p');
        p.innerText = inputTexto.value;
        divParagrafos.appendChild(p);
        inputTexto.value = "";
        displayChars.innerText = "0";
    }
};

document.getElementById('btnLista').onclick = function() {
    let tipo = document.getElementById('tipoLista').value;
    let lista = document.createElement(tipo);
    for(let i=1; i<=3; i++) {
        let li = document.createElement('li');
        li.innerText = "Item " + i;
        lista.appendChild(li);
    }
    document.getElementById('areaListas').appendChild(lista);
};

document.getElementById('btnReset').onclick = function() {
    location.reload();
};