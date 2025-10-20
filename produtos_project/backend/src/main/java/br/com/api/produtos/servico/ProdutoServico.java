package br.com.api.produtos.servico;

import br.com.api.produtos.modelo.ProdutoModelo;
import br.com.api.produtos.modelo.RespostaModelo;
import br.com.api.produtos.repositorio.ProdutoRepositorio;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProdutoServico {

    @Autowired
    private ProdutoRepositorio repositorio;

    public List<ProdutoModelo> listar() {
        return repositorio.findAll();
    }

    public RespostaModelo cadastrar(ProdutoModelo produto) {
        repositorio.save(produto);
        return new RespostaModelo("Produto cadastrado com sucesso!");
    }

    public RespostaModelo alterar(Long id, ProdutoModelo novo) {
        Optional<ProdutoModelo> opt = repositorio.findById(id);
        if (!opt.isPresent()) {

            return new RespostaModelo("Produto não encontrado.");
        }
        ProdutoModelo p = opt.get();
        p.setNome(novo.getNome());
        p.setMarca(novo.getMarca());
        p.setPreco(novo.getPreco());
        repositorio.save(p);
        return new RespostaModelo("Produto atualizado com sucesso!");
    }

    public RespostaModelo remover(Long id) {
        if (!repositorio.existsById(id)) {
            return new RespostaModelo("Produto não encontrado.");
        }
        repositorio.deleteById(id);
        return new RespostaModelo("Produto removido com sucesso!");
    }
}
