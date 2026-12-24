<img src="assets/hero.svg" width="100%" alt="Paulo Victor Pinheiro, desenvolvedor full stack: Java, Spring Boot e React. Tiro negócios do papel e coloco em sistema.">

<p>
  <a href="https://www.linkedin.com/in/paulo-v-pinheiro/"><img src="assets/btn-linkedin.svg" height="44" alt="LinkedIn"></a>
  <a href="mailto:paulovpinheiroo@gmail.com"><img src="assets/btn-email.svg" height="44" alt="E-mail: paulovpinheiroo@gmail.com"></a>
</p>

Construo sistemas de gestão para pequenos negócios: agenda, estoque, vendas, CRM e as integrações entre eles. Gosto de entender a regra de negócio antes de escrever código.

Em cada projeto, clique em **Como funciona por dentro** para abrir os detalhes.

## Cliniva

Sistema de gestão para clínicas de estética: agenda, clientes, serviços, estoque e financeiro. A versão online está fora do ar no momento; o código está aberto para leitura.

<a href="https://github.com/paulovpinheiroo/Cliniva"><img src="assets/cliniva.png" width="100%" alt="Página inicial do Cliniva, com um exemplo do painel do dia"></a>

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

## No trabalho

Em equipe, desenvolvo CRMs, portais e integrações que a empresa usa para vender e atender. O código é privado, então conto aqui o que faço.

<img src="assets/trabalho.svg" width="100%" alt="Animação: o caminho do cliente passa por anúncio, lead, CRM, proposta, assinatura e portal">

<details>
<summary><b>CRM e funil de vendas</b></summary>
<br>

- Funil em quadro, com ficha do lead, distribuição entre vendedores e histórico de etapas
- Do lead ao cliente: negócio, proposta, processo e documentos ligados entre si
- Cartões que dá para usar pelo teclado, foco visível e aviso antes de perder alterações

</details>

<details>
<summary><b>Portal do cliente e site</b></summary>
<br>

- Portal onde o cliente acompanha processos, envia documentos e pede alterações
- Visita guiada no primeiro acesso, com entrada liberada pela equipe
- Site de captação com pesquisa de marcas, limite de consultas por IP e consentimento de cookies

</details>

<details>
<summary><b>Integrações e automação</b></summary>
<br>

- Leads de formulários da Meta, com tratamento de datas, telefones e CEPs que chegam em formatos diferentes
- Proposta aceita automaticamente quando todos os documentos são assinados
- Conexão com WhatsApp e CRMs externos, sem duplicar contatos
- Alertas gerados a partir das publicações do INPI

</details>

<details>
<summary><b>Métricas para decidir</b></summary>
<br>

- Funil de anúncios por campanha e vendedor, com gasto, resultado e taxa de conversão
- Custo por lead e custo de aquisição por rede
- Demonstrativo de resultado (DRE) com exportação em CSV

</details>

**Como eu trabalho**

- **Pergunto antes de programar.** Prefiro entender a regra de negócio a adivinhar.
- **Cuido de ponta a ponta.** Banco, API, tela e documentação da mesma funcionalidade.
- **Testo os casos chatos.** Data digitada errada, telefone fora do padrão, nome com símbolo.
- **Entrego em partes pequenas.** Commits claros e revisão por pull request.

## Tecnologias que uso

**Backend**

<p>
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java">
  <img src="https://img.shields.io/badge/Spring%20Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Node.js-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify">
  <img src="https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Flask-3BABC3?style=for-the-badge&logo=flask&logoColor=white" alt="Flask">
</p>

**Frontend**

<p>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white" alt="CSS">
</p>

**Banco de dados**

<p>
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/MariaDB-003545?style=for-the-badge&logo=mariadb&logoColor=white" alt="MariaDB">
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma">
  <img src="https://img.shields.io/badge/Flyway-CC0200?style=for-the-badge&logo=flyway&logoColor=white" alt="Flyway">
</p>

**Testes e infraestrutura**

<p>
  <img src="https://img.shields.io/badge/JUnit%205-25A162?style=for-the-badge&logo=junit5&logoColor=white" alt="JUnit 5">
  <img src="https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white" alt="Postman">
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions">
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git">
</p>

## O que estou estudando

| Projeto | O que pratico | Situação |
|---|---|---|
| [Kanban Board](https://github.com/paulovpinheiroo/kaban-board) | Frontend com React 19 e TypeScript | Começando agora |
| [Estruturas de Dados em C](https://github.com/paulovpinheiroo/Estrutura-de-Dados-C) | Ponteiros, listas encadeadas e vetores dinâmicos | Em andamento |

<details>
<summary><b>Estudos anteriores</b></summary>
<br>

| Projeto | O que pratiquei |
|---|---|
| [Login e CRUD de usuários](https://github.com/paulovpinheiroo/Authentication-Login-CRUD-Flask) | Autenticação com Flask, senhas com bcrypt e Docker |
| [Pagamento com Pix](https://github.com/paulovpinheiroo/Payment-Notification-Flask) | Cobrança com QR Code em Flask |
| [CRUD de tarefas](https://github.com/paulovpinheiroo/Tasks-Crud-Flask) | API REST com Flask e testes |
| [Qfome](https://github.com/paulovpinheiroo/qfome) | Página de apresentação em HTML e CSS |

</details>
