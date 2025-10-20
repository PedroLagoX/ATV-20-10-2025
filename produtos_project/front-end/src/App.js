import React, { useEffect, useState } from "react";
import Formulario from "./Formulario";
import Tabela from "./Tabela";
import "./App.css";

function App() {
  const [vetor, setVetor] = useState([]);
  const [produto, setProduto] = useState({ id: 0, nome: "", marca: "", preco: 0 });
  const [btnCadastrar, setBtnCadastrar] = useState(true);

  useEffect(() => {
    obterProdutos();
  }, []);

  // 🔹 Listar
  function obterProdutos() {
    fetch("http://localhost:8080/listar")
      .then(res => res.json())
      .then(data => setVetor(data))
      .catch(err => console.error("Erro ao listar:", err));
  }

  // 🔹 Cadastrar
  function cadastrar(obj) {
    if (!obj.nome || !obj.marca) {
      alert("Preencha todos os campos!");
      return;
    }

    fetch("http://localhost:8080/cadastrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj)
    })
      .then(() => {
        limparFormulario();
        obterProdutos();
      })
      .catch(err => console.error("Erro ao cadastrar:", err));
  }

  // 🔹 Selecionar produto
  function selecionar(prod) {
    setProduto(prod);
    setBtnCadastrar(false);
  }

  // 🔹 Alterar
  function alterar(obj) {
    if (!obj.id || obj.id === 0) {
      alert("Selecione um produto válido para alterar!");
      return;
    }

    fetch(`http://localhost:8080/alterar/${obj.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj)
    })
      .then(() => {
        limparFormulario();
        obterProdutos();
        setBtnCadastrar(true);
      })
      .catch(err => console.error("Erro ao alterar:", err));
  }

  // 🔹 Remover
  function remover(id) {
    if (!id || id === 0) {
      alert("Selecione um produto válido para remover!");
      return;
    }

    if (window.confirm("Tem certeza que deseja remover este produto?")) {
      fetch(`http://localhost:8080/remover/${id}`, { method: "DELETE" })
        .then(() => {
          limparFormulario();
          obterProdutos();
          setBtnCadastrar(true);
        })
        .catch(err => console.error("Erro ao remover:", err));
    }
  }

  // 🔹 Limpar formulário
  function limparFormulario() {
    setProduto({ id: 0, nome: "", marca: "", preco: 0 });
    setBtnCadastrar(true);
  }

  return (
    <div className="container">
      <h1 className="text-center mt-3">Cadastro de Produtos</h1>
      <div className="row">
        <div className="col-md-6">
          <Formulario
            cadastrar={cadastrar}
            produto={produto}
            btnCadastrar={btnCadastrar}
            alterar={alterar}
            remover={remover}
            cancelar={limparFormulario}
          />
        </div>
        <div className="col-md-6">
          <Tabela vetor={vetor} selecionar={selecionar} />
        </div>
      </div>
    </div>
  );
}

export default App;
