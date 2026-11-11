# Orientações necessárias para testar as funcionalidades implementadas no backend (API) da Recuperação Prática

## Tecnologias Utilizadas :
- Node.js
- Express
- MySQL

## Bibliotecas Utilizadas :
- dotenv
- mysql2

## Estrutura MVC (organização de pastas e arquivo de uma API), Exemplo de como fica a estrutura organizada em MVC :

![MVC]({48AC3E16-8D0D-4DD3-8513-932C8EF5DAAE}.png)

## Tabelas de Relacionamento DER :
![DER]({064D2536-5DD6-416B-987A-9497876CBCB9}.png)

## Exemplo de como fica o script no mysql workbench :

CREATE DATABASE IF NOT EXISTS centralChamados;
USE centralChamados;

-- =====================================================
-- TABELA: solicitantes
-- =====================================================
CREATE TABLE solicitantes (
    id INT AUTO_INCREMENT,
    nomeCompleto VARCHAR(120) NOT NULL,
    email VARCHAR(254) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    dataCadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT pk_solicitantes
        PRIMARY KEY (id)
);

-- =====================================================
-- TABELA: chamados
-- =====================================================
CREATE TABLE chamados (
    id INT AUTO_INCREMENT,
    solicitanteId INT NOT NULL,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT NOT NULL,
    prioridade ENUM('baixa', 'media', 'alta')
        NOT NULL DEFAULT 'media',
    situacao ENUM('aberto', 'em_atendimento', 'resolvido')
        NOT NULL DEFAULT 'aberto',
    dataAbertura DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dataAtualizacao DATETIME NOT NULL
        DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT pk_chamados
        PRIMARY KEY (id),
    CONSTRAINT fk_chamados_solicitantes
        FOREIGN KEY (solicitanteId)
        REFERENCES solicitantes(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

-- =====================================================
-- INSERÇÃO DE DADOS: solicitantes
-- =====================================================
INSERT INTO solicitantes (nomeCompleto, email, telefone)
VALUES
('Mariana Oliveira', 'mariana.oliveira@email.com', '47999112233'),
('Rafael Santos', 'rafael.santos@email.com', '47999223344'),
('Beatriz Almeida', 'beatriz.almeida@email.com', NULL),
('Lucas Ferreira', 'lucas.ferreira@email.com', '47999334455'),
('Camila Rodrigues', 'camila.rodrigues@email.com', '47999445566');

-- =====================================================
-- INSERÇÃO DE DADOS: chamados
-- =====================================================
INSERT INTO chamados (solicitanteId, titulo, descricao, prioridade, situacao) VALUE
(1, 'Computador não inicia', 'O computador apresenta tela preta ao ser ligado.', 'alta', 'aberto'),
(2, 'Problema de acesso ao sistema', 'O sistema interno apresenta erro durante o login.', 'media', 'em_atendimento'),
(1, 'Instalação de impressora', 'Solicito auxílio para instalar uma impressora.', 'baixa', 'resolvido'),
(3, 'Internet instável', 'A conexão apresenta quedas frequentes durante o expediente.', 'alta', 'aberto'),
(4, 'Atualização de software', 'É necessário atualizar o software do setor administrativo.', 'media', 'em_atendimento'),
(5, 'Teclado com defeito', 'Algumas teclas do teclado não estão funcionando corretamente.', 'baixa', 'aberto'),
(2, 'Lentidão no computador', 'O computador apresenta lentidão durante a utilização dos sistemas.', 'media', 'resolvido'),
(3, 'Falha na conexão de rede', 'A estação de trabalho não consegue acessar a rede interna.', 'alta', 'em_atendimento');

-- =====================================================
-- CONSULTAS PARA CONFERÊNCIA DOS DADOS
-- =====================================================

-- Consultar todos os solicitantes
SELECT * 
FROM solicitantes;

-- Consultar todos os chamados
SELECT *
FROM chamados;

-- Consultar chamados com os dados dos solicitantes
SELECT chamados.id, chamados.titulo, chamados.descricao, chamados.prioridade, chamados.situacao, chamados.dataAbertura, solicitantes.id AS solicitanteId, solicitantes.nomeCompleto, solicitantes.email
FROM chamados
INNER JOIN solicitantes
    ON chamados.solicitanteId = solicitantes.id;

-- Consultar somente chamados em aberto
SELECT *
FROM chamados
WHERE situacao = 'aberto';

-- Consultar chamados de alta prioridade
SELECT *
FROM chamados
WHERE prioridade = 'alta';

## Passo a passo de como executar :
1. Execute o `database/script.sql` no MySQL Worckbench;

2. Abra um terminal na pasta do projeto e execute o comando :
```powershell
npm init -y

```
3. E depois execute :
```powershell
npm install node nodemon express dotenv mysql2
```
4. Copie `.env.example` para `.env` e modifique usuário, senha e os demais dados correspondentes; Exemplo de como fica o arquivo .env.example :

![.env.example]({A1E766EE-FF64-4753-B8A6-82D4A45D0376}.png)

5. Execute `npm run dev` para desenvolvimento ou `npm start` para execução normal; Exemplo no terminal de como fica após a execução do comando :

![npm start]({96919DA4-A1E2-49F4-A98B-93A12C932171}.png)

6. No terminal aparecerá : A API ficará disponível em `http://localhost:3033`.

## Rotas :
Base : `/chamados`

| Método | Rota | Descrição |
|------- |----- |---------- |
| GET | `/chamados` | Lista chamados |
| GET | `/chamados/:id` | Consulta um chamado |
| POST | `/chamados` | Cadastra um chamado |
| PUT | `/chamados/:id` | Atualização completa |
| DELETE | `/chamados/:id` | Exclui um chamado |

### Exemplo de body(chamados) para POST/PUT
```json
{
  "titulo": "Computador não inicia",
  "descricao": "O computador apresenta tela preta ao ser ligado.",
  "prioridade": "alta",
  "situacao": "aberto"
}
```