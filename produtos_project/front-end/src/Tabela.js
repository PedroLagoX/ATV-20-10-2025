import React from "react";

export default function Tabela({ vetor, selecionar }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Id</th>
          <th>Nome</th>
          <th>Marca</th>
          <th>Preço</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {vetor && vetor.map(prod => (
          <tr key={prod.id}>
            <td>{prod.id}</td>
            <td>{prod.nome}</td>
            <td>{prod.marca}</td>
            <td>{prod.preco}</td>
            <td>
              <button className="btn btn-sm btn-primary" onClick={() => selecionar(prod)}>Selecionar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
