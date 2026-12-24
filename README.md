<img src="assets/hero.svg" width="100%" alt="Paulo Victor Pinheiro, desenvolvedor full stack: Java, Spring Boot e React. Tiro negócios da planilha e coloco em sistema.">

<p>
  <a href="https://www.linkedin.com/in/paulo-v-pinheiro/"><img src="assets/btn-linkedin.svg" height="44" alt="LinkedIn"></a>
  <a href="mailto:paulovpinheiroo@gmail.com"><img src="assets/btn-email.svg" height="44" alt="E-mail: paulovpinheiroo@gmail.com"></a>
  <a href="https://cliniva-wheat.vercel.app"><img src="assets/btn-cliniva.svg" height="44" alt="Abrir o Cliniva"></a>
</p>

Construo sistemas de gestão para pequenos negócios: agenda, estoque, vendas, CRM e as integrações entre eles. Gosto de entender a regra de negócio antes de escrever código.

Em cada projeto, clique em **Como funciona por dentro** para abrir os detalhes.

## Cliniva

Sistema de gestão para clínicas de estética: agenda, clientes, serviços, estoque e financeiro.

<a href="https://cliniva-wheat.vercel.app"><img src="assets/cliniva.png" width="100%" alt="Página inicial do Cliniva, com um exemplo do painel do dia"></a>

<details>
<summary><b>Como funciona por dentro</b></summary>
<br>

- Várias clínicas na mesma plataforma, com painel administrativo
- Página pública de agendamento para cada clínica, com limite de requisições
- Autenticação com Supabase, com o JWT validado na API via JWKS
- Resumo do dia gerado com IA

`Java 21` `Spring Boot 4` `PostgreSQL` `React 19` `TypeScript` `Tailwind CSS`

[Ver o código](https://github.com/paulovpinheiroo/Cliniva)

</details>

## Gestão para loja de jalecos

Substitui a planilha de produtos, estoque e vendas de uma loja real, e está instalado no computador dela. O código é privado.

<img src="assets/estoque.svg" width="100%" alt="Animação: entradas, vendas e correções de estoque são lançadas uma a uma, sem apagar nada">

<details>
<summary><b>Como funciona por dentro</b></summary>
<br>

- Estoque em livro-razão imutável, que é a fonte da verdade do saldo
- Vendas, encomendas, sugestão de reposição, relatórios e calendário
- Backup e restauração pela própria tela
- Mais de 170 regras de negócio documentadas

`Java 21` `Spring Boot 4` `PostgreSQL` `Flyway` `React 19` `TanStack Query` `Docker`

</details>

## MoaBet API

API REST que simula uma casa de apostas, feita para estudar segurança e arquitetura em camadas.

<a href="https://github.com/paulovpinheiroo/Moabet_API"><img src="assets/moabet.svg" width="100%" alt="Animação: cada requisição passa por token, papel e dono do recurso; o acesso à carteira de outro usuário é bloqueado"></a>

<details>
<summary><b>Como funciona por dentro</b></summary>
<br>

- JWT com papéis de administrador e usuário
- Proteção contra IDOR: nenhum ID vindo do cliente é aceito sem conferir o usuário autenticado
- Valores monetários em `BigDecimal`

`Java 21` `Spring Boot 3` `Spring Security` `MySQL` `Docker`

[Ver o código](https://github.com/paulovpinheiroo/Moabet_API)

</details>

## Mais sobre mim

<details>
<summary><b>No trabalho</b></summary>
<br>

Em equipe, desenvolvo sistemas internos e CRMs em repositórios privados, com Node.js, React e PHP, incluindo integrações com assinatura digital e WhatsApp.

</details>

<details>
<summary><b>Tecnologias que uso</b></summary>
<br>

| | |
|---|---|
| **Backend** | Java, Spring Boot, Node.js, Fastify, PHP |
| **Frontend** | React, TypeScript, Tailwind CSS, Vite |
| **Dados** | PostgreSQL, MySQL, Supabase |
| **Infraestrutura** | Docker, GitHub Actions |

</details>

<details>
<summary><b>O que estou estudando</b></summary>
<br>

[Estruturas de dados em C](https://github.com/paulovpinheiroo/Estrutura-de-Dados-C): ponteiros, listas encadeadas e vetores dinâmicos.

</details>
