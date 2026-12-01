package br.ueg.trindade.gabriel_projeto.fullstack.repository;

import br.ueg.trindade.gabriel_projeto.fullstack.model.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
}