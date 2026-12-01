
package br.ueg.trindade.gabriel_projeto.fullstack.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.ueg.trindade.gabriel_projeto.fullstack.model.Produto;

@Repository
public interface ProdutoRepository extends JpaRepository<Produto, Long> {
}
