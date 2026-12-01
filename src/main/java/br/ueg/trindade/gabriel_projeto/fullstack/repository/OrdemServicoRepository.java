
package br.ueg.trindade.gabriel_projeto.fullstack.repository;

import br.ueg.trindade.gabriel_projeto.fullstack.model.OrdemServico;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrdemServicoRepository
        extends JpaRepository<OrdemServico, Long> {

    List<OrdemServico> findByClienteId(Long clienteId);

    List<OrdemServico> findByStatus(String status);
}
