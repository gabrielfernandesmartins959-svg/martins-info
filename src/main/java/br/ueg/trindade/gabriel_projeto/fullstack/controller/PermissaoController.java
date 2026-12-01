package br.ueg.trindade.gabriel_projeto.fullstack.controller;

import br.ueg.trindade.gabriel_projeto.fullstack.model.Permissao;
import br.ueg.trindade.gabriel_projeto.fullstack.service.PermissaoService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/permissoes")
@CrossOrigin(origins = "*")
public class PermissaoController {

    private final PermissaoService permissaoService;

    public PermissaoController(PermissaoService permissaoService) {
        this.permissaoService = permissaoService;
    }

    @GetMapping
    public List<Permissao> listarPermissoes() {
        return permissaoService.listarTodos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Permissao> buscarPermissao(@PathVariable Long id) {
        return permissaoService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Permissao criarPermissao(@RequestBody Permissao permissao) {
        return permissaoService.criar(permissao);
    }

    @PutMapping("/{id}")
    public Permissao atualizarPermissao(
            @PathVariable Long id,
            @RequestBody Permissao permissao) {
        return permissaoService.atualizar(id, permissao);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluirPermissao(@PathVariable Long id) {
        permissaoService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}