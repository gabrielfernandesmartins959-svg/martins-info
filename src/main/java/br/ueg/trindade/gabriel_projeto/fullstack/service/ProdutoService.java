
package br.ueg.trindade.gabriel_projeto.fullstack.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.ueg.trindade.gabriel_projeto.fullstack.model.Produto;
import br.ueg.trindade.gabriel_projeto.fullstack.repository.ProdutoRepository;

@Service
public class ProdutoService {

    private final ProdutoRepository produtoRepository;

    public ProdutoService(ProdutoRepository produtoRepository) {
        this.produtoRepository = produtoRepository;
    }

    public List<Produto> listarTodos() {
        return produtoRepository.findAll();
    }

    public Produto buscarPorId(Long id) {
        return produtoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Produto não encontrado"));
    }

    public Produto salvar(Produto produto) {

        if (produto.getNome() == null || produto.getNome().isBlank()) {
            throw new RuntimeException("O nome do produto é obrigatório");
        }

        if (produto.getPreco() == null || produto.getPreco() <= 0) {
            throw new RuntimeException("O preço deve ser maior que zero");
        }

        if (produto.getQuantidade() == null || produto.getQuantidade() < 0) {
            throw new RuntimeException("A quantidade não pode ser negativa");
        }

        if (produto.getCategoria() == null ||
                produto.getCategoria().getId() == null) {
            throw new RuntimeException("Selecione uma categoria");
        }

        return produtoRepository.save(produto);
    }

    public Produto atualizar(Long id, Produto dados) {
        Produto produto = buscarPorId(id);

        produto.setNome(dados.getNome());
        produto.setDescricao(dados.getDescricao());
        produto.setPreco(dados.getPreco());
        produto.setQuantidade(dados.getQuantidade());
        produto.setCategoria(dados.getCategoria());

        return produtoRepository.save(produto);
    }

    public void excluir(Long id) {
        Produto produto = buscarPorId(id);
        produtoRepository.delete(produto);
    }
}
