async function loadData(cep) {
    const RESPONSE = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    return await RESPONSE.json();

    
}





let cepDigitado = Number(prompt("digite um cep"))

console.log (cepDigitado)

let dados = await loadData(cepDigitado);

console.log(dados);


let body = document.querySelector("body")

if (!dados.cep) {
    body.innerHTML = `
        <h1>Dados não encontrados!</h1>
    `;
}
else {
     
    body.innerHTML =

     `
<h1>Busque por CEP</h1>
<ul>
    <p>${dados.cep || "Não informado"}</p>
    <p>${dados.logradouro || "Não informado"}</p>
    <p>${dados.complemento || "Não informado"}</p>
    <p>${dados.unidade || "Não informado"}</p>
    <p>${dados.bairro || "Não informado"}</p>
    <p>${dados.localidade || "Não informado"}</p>
    <p>${dados.uf || "Não informado"}</p>
    <p>${dados.estado || "Não informado"}</p>
    <p>${dados.regiao || "Não informado"}</p>
    <p>${dados.ddd || "Não informado"}</p>
</ul>
`;
}

