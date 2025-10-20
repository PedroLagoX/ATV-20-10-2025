package br.com.api.produtos.controle;

import br.com.api.produtos.modelo.ProdutoModelo;
import br.com.api.produtos.modelo.RespostaModelo;
import br.com.api.produtos.servico.ProdutoServico;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class ProdutoControle {

    @Autowired
    private ProdutoServico servico;

    @GetMapping("/listar")
    public List<ProdutoModelo> listar() {
        return servico.listar();
    }

    @PostMapping("/cadastrar")
    public RespostaModelo cadastrar(@RequestBody ProdutoModelo produto) {
        return servico.cadastrar(produto);
    }

    @PutMapping("/alterar/{id}")
    public RespostaModelo alterar(@PathVariable Long id, @RequestBody ProdutoModelo produto) {
        return servico.alterar(id, produto);
    }

    @DeleteMapping("/remover/{id}")
    public RespostaModelo remover(@PathVariable Long id) {
        return servico.remover(id);
    }
}
