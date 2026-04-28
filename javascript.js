function login() {
    const email = document.getElementById("button_login").value;

    if (email === "") {
        alert("Digite seu email!");
        return;
    }

    // Aqui você pode colocar validação real depois
    if (email.includes("@")) {
        alert("Login bem-sucedido!");
        window.location.href = "dashboard.html";
    } else {
        alert("Email inválido!");
    }

}

 function getData(){
    return JSON.parse(localStorage.getItem('produtores') || '[]');
  }

  function saveData(data){
    localStorage.setItem('produtores', JSON.stringify(data));
  }



function addprodutor() { 
    let nome = document.getElementById('nome_produtor').value;
    let contato = document.getElementById('contato_produtor').value;
    let regiao = document.getElementById('regiao_produtor').value;


    if (nome === "" || contato === "" || regiao === "") {
        alert("Preencha tudo!");
        return;
    }
    let data = getData();
    data.push({ nome, contato, regiao });
    saveData(data);

    data.forEach(produtor => {
        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produtor.nome}</td>
            <td>${produtor.contato}</td>
            <td>${produtor.regiao}</td>
        `;

        tabela.appendChild(linha);
    });
}

    renderTabela();


    alert("Produtor cadastrado com sucesso!");

