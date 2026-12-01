
package br.ueg.trindade.gabriel_projeto.fullstack.controller;

import br.ueg.trindade.gabriel_projeto.fullstack.model.Cliente;
import br.ueg.trindade.gabriel_projeto.fullstack.repository.ClienteRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/clientes")
public class ClienteController {

    private final ClienteRepository repository;

    public ClienteController(ClienteRepository repository) {
        this.repository = repository;
    }

    // Listar todos os clientes
    @GetMapping
    public List<Cliente> listar() {
        return repository.findAll();
    }

    // Buscar cliente pelo ID
    @GetMapping("/{id}")
    public ResponseEntity<Cliente> buscar(@PathVariable Long id) {
        Optional<Cliente> cliente = repository.findById(id);

        if (cliente.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(cliente.get());
    }

    // Cadastrar cliente
    @PostMapping
    public ResponseEntity<Cliente> cadastrar(
            @RequestBody Cliente cliente) {

        cliente.setId(null);

        Cliente salvo = repository.save(cliente);

        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    // Atualizar cliente
    @PutMapping("/{id}")
    public ResponseEntity<Cliente> atualizar(
            @PathVariable Long id,
            @RequestBody Cliente dados) {

        Optional<Cliente> encontrado = repository.findById(id);

        if (encontrado.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Cliente cliente = encontrado.get();

        cliente.setNome(dados.getNome());
        cliente.setCpf(dados.getCpf());
        cliente.setTelefone(dados.getTelefone());
        cliente.setEmail(dados.getEmail());
        cliente.setEndereco(dados.getEndereco());

        Cliente atualizado = repository.save(cliente);

        return ResponseEntity.ok(atualizado);
    }

    // Excluir cliente
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
