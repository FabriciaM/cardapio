const container = document.querySelector(".container");

fetch("./cardapio.json")
  .then((response) => response.json())
  .then((data) => {
    let entradas = data.entradas;
    entradas.forEach((entrada) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("entrada");

      const tipoDiv = document.createElement("div");
      tipoDiv.classList.add("tipo");
      tipoDiv.textContent = entrada.tipo;
      itemDiv.appendChild(tipoDiv);

      const nomeDiv = document.createElement("div");
      nomeDiv.classList.add("nome");
      nomeDiv.textContent = entrada.nome;
      itemDiv.appendChild(nomeDiv);

       const img = document.createElement("img");
      img.src = entrada.img;
      itemDiv.appendChild(img);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
      descricaoDiv.textContent = entrada.descricao;
      itemDiv.appendChild(descricaoDiv);

      const precoDiv = document.createElement("div");
      precoDiv.classList.add("preco");
      precoDiv.textContent = entrada.preco;
      itemDiv.appendChild(precoDiv);

      const ingredientesDiv = document.createElement("div");
      ingredientesDiv.classList.add("ingredientes");
      ingredientesDiv.textContent = entrada.ingredientes;
      itemDiv.appendChild(ingredientesDiv);

      const acompanhamentosDiv = document.createElement("div");
      acompanhamentosDiv.classList.add("acompanhamentos");
      acompanhamentosDiv.textContent = entrada.acompanhamentos;
      itemDiv.appendChild(acompanhamentosDiv);

      container.appendChild(itemDiv);
    });

    let pratos_principais = data.pratos_principais;
    pratos_principais.forEach((prato) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("principal");

      const tipoDiv = document.createElement("div");
      tipoDiv.classList.add("tipo");
      tipoDiv.textContent = prato.tipo;
      itemDiv.appendChild(tipoDiv);

      const nomeDiv = document.createElement("div");
      nomeDiv.classList.add("nome");
      nomeDiv.textContent = prato.nome;
      itemDiv.appendChild(nomeDiv);

       const img = document.createElement("img");
      img.src = prato.img;
      itemDiv.appendChild(img);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
        descricaoDiv.textContent = prato.descricao;
      itemDiv.appendChild(descricaoDiv);

      const precoDiv = document.createElement("div");
      precoDiv.classList.add("preco");
      precoDiv.textContent = prato.preco;
      itemDiv.appendChild(precoDiv);

      const ingredientesDiv = document.createElement("div");
      ingredientesDiv.classList.add("ingredientes");
      ingredientesDiv.textContent = prato.ingredientes;
      itemDiv.appendChild(ingredientesDiv);

      const acompanhamentosDiv = document.createElement("div");
      acompanhamentosDiv.classList.add("acompanhamentos");
      acompanhamentosDiv.textContent = prato.acompanhamentos;
      itemDiv.appendChild(acompanhamentosDiv);
      
     
      
      container.appendChild(itemDiv);
    });

    let sobremesas = data.sobremesas;
    sobremesas.forEach((sobremesa) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("sobremesa");

      const tipoDiv = document.createElement("div");
      tipoDiv.classList.add("tipo");
      tipoDiv.textContent = sobremesa.tipo;
      itemDiv.appendChild(tipoDiv);

      const nomeDiv = document.createElement("div");
      nomeDiv.classList.add("nome");
      nomeDiv.textContent = sobremesa.nome;
      itemDiv.appendChild(nomeDiv);

       const img = document.createElement("img");
      img.src = sobremesa.img;
      itemDiv.appendChild(img);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
        descricaoDiv.textContent = sobremesa.descricao;
      itemDiv.appendChild(descricaoDiv);

      const precoDiv = document.createElement("div");
      precoDiv.classList.add("preco");
      precoDiv.textContent = sobremesa.preco;
      itemDiv.appendChild(precoDiv);

      const ingredientesDiv = document.createElement("div");
      ingredientesDiv.classList.add("ingredientes");
      ingredientesDiv.textContent = sobremesa.ingredientes;
      itemDiv.appendChild(ingredientesDiv);

      const acompanhamentosDiv = document.createElement("div");
      acompanhamentosDiv.classList.add("acompanhamentos");
      acompanhamentosDiv.textContent = sobremesa.acompanhamentos;
      itemDiv.appendChild(acompanhamentosDiv);
      
     
      
      container.appendChild(itemDiv);
    });


    let bebidas = data.bebidas;
    bebidas.forEach((bebida) => {
      const itemDiv = document.createElement("div");
      itemDiv.classList.add("bebida");

      const tipoDiv = document.createElement("div");
      tipoDiv.classList.add("tipo");
      tipoDiv.textContent = bebida.tipo;
      itemDiv.appendChild(tipoDiv);

      const nomeDiv = document.createElement("div");
      nomeDiv.classList.add("nome");
      nomeDiv.textContent = bebida.nome;
      itemDiv.appendChild(nomeDiv);

       const img = document.createElement("img");
      img.src = bebida.img;
      itemDiv.appendChild(img);

      const descricaoDiv = document.createElement("div");
      descricaoDiv.classList.add("descricao");
        descricaoDiv.textContent = bebida.descricao;
      itemDiv.appendChild(descricaoDiv);

      const precoDiv = document.createElement("div");
      precoDiv.classList.add("preco");
      precoDiv.textContent = bebida.preco;
      itemDiv.appendChild(precoDiv);

      const ingredientesDiv = document.createElement("div");
      ingredientesDiv.classList.add("ingredientes");
      ingredientesDiv.textContent = bebida.ingredientes;
      itemDiv.appendChild(ingredientesDiv);

      const acompanhamentosDiv = document.createElement("div");
      acompanhamentosDiv.classList.add("acompanhamentos");
      acompanhamentosDiv.textContent = bebida.acompanhamentos;
      itemDiv.appendChild(acompanhamentosDiv);
      
     
      
      container.appendChild(itemDiv);
    });
    
  });
