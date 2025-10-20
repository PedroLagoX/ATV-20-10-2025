import React, { useEffect, useState } from "react";

export default function Formulario({ cadastrar, produto, btnCadastrar, alterar, remover, cancelar }) {
  const [obj, setObj] = useState({ id: 0, nome: "", marca: "", preco: 0 });

  useEffect(() => {
    setObj(produto);
  }, [produto]);

  function onChange(e) {
    const { name, value } = e.target;
    setObj(prev => ({ ...prev, [name]: name === "preco" ? parseFloat(value) || 0 : value }));
  }

  return (
    <form>
      <div className="mb-3">
        <label>Nome</label>
        <input type="text" className="form-control" name="nome" value={obj.nome || ""} onChange={onChange} />
      </div>
      <div className="mb-3">
        <label>Marca</label>
        <input type="text" className="form-control" name="marca" value={obj.marca || ""} onChange={onChange} />
      </div>
      <div className="mb-3">
        <label>Preço</label>
        <input type="number" step="0.01" className="form-control" name="preco" value={obj.preco || 0} onChange={onChange} />
      </div>

      {btnCadastrar ? (
        <input type="button" value="Cadastrar" className="btn btn-primary me-2" onClick={() => cadastrar(obj)} />
      ) : (
        <>
          <input type="button" value="Alterar" className="btn btn-success me-2" onClick={() => alterar(obj)} />
          <input type="button" value="Remover" className="btn btn-danger me-2" onClick={() => remover(obj.id)} />
          <input type="button" value="Cancelar" className="btn btn-secondary" onClick={cancelar} />
        </>
      )}
    </form>
  );
}
