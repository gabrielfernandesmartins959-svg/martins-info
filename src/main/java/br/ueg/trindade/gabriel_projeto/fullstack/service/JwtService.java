
package br.ueg.trindade.gabriel_projeto.fullstack.service;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import java.util.Base64;

@Service
public class JwtService {

    private final SecretKey secretKey;
    private final long expiracao;

    public JwtService(
            @Value("${app.jwt.secret}") String segredo,
            @Value("${app.jwt.expiration}") long expiracao) {

        byte[] chave = Base64.getDecoder().decode(segredo);

        this.secretKey = Keys.hmacShaKeyFor(chave);
        this.expiracao = expiracao;
    }

    public String gerarToken(String email) {

        Date agora = new Date();
        Date validade = new Date(agora.getTime() + expiracao);

        return Jwts.builder()
                .subject(email)
                .issuedAt(agora)
                .expiration(validade)
                .signWith(secretKey)
                .compact();
    }

    public String extrairEmail(String token) {
        return extrairClaims(token).getSubject();
    }

    public boolean validarToken(String token, String email) {
        try {
            String emailToken = extrairEmail(token);

            return emailToken.equals(email)
                    && extrairClaims(token).getExpiration().after(new Date());

        } catch (Exception e) {
            return false;
        }
    }

    private Claims extrairClaims(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}
