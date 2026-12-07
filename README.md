# Formulário de Inscrição - Programa Trilhas

Página de formulário de inscrição desenvolvida para o desafio de Front-end do Programa Trilhas (Inova Maranhão), seguindo o layout disponibilizado no Figma.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## Funcionalidades

- Layout responsivo baseado no protótipo do Figma.
- Validação em JavaScript dos campos obrigatórios antes do envio:
  - **Data de nascimento:** verifica formato `DD/MM/AAAA`, validade da data no calendário e impede datas futuras.
  - **CPF:** valida 11 dígitos numéricos e confere os dígitos verificadores.
  - **E-mail:** verifica formato válido com `@` e domínio.
  - **Telefone:** aceita DDD + número (10 ou 11 dígitos) e bloqueia letras.
- Exibição de mensagens de erro diretamente abaixo de cada campo inválido.

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/mahoragaexe/formulario-trilhas.git
   ```
2. Abra o arquivo `index.html` no navegador.
