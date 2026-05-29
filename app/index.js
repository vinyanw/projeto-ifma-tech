const express = require('express');
const app = express();
const port = 3000;

// Estilo CSS focado em tons de preto e cinza escuro para o tema Dark
const layoutHTML = (title, content) => `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <title>${title}</title>
        <style>
            body { 
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                line-height: 1.6; 
                margin: 0; 
                padding: 40px; 
                background-color: #0d0d0d; /* Preto profundo */
                color: #e6e6e6; /* Texto claro para contraste */
            }
            .container {
                max-width: 800px;
                margin: 0 auto;
            }
            h1 { color: #ffffff; border-bottom: 2px solid #262626; padding-bottom: 10px; }
            h2 { color: #cccccc; }
            h3 { color: #a6a6a6; }
            nav { 
                margin-bottom: 30px; 
                padding: 15px; 
                background: #1a1a1a; /* Cinza muito escuro */
                border: 1px solid #262626;
                border-radius: 6px; 
            }
            nav a { 
                margin-right: 15px; 
                text-decoration: none; 
                color: #ffffff; 
                font-weight: bold; 
            }
            nav a:hover { 
                color: #8c8c8c; 
                text-decoration: underline; 
            }
            ul { padding-left: 20px; }
            li { margin-bottom: 10px; color: #cccccc; }
            strong { color: #ffffff; }
            .footer { 
                margin-top: 50px; 
                font-size: 0.85em; 
                color: #595959; 
                border-top: 1px solid #262626; 
                padding-top: 15px; 
            }
        </style>
    </head>
    <body>
        <div class="container">
            <nav>
                <a href="/">Início</a> | 
                <a href="/sobre">Sobre o Projeto</a> | 
                <a href="/esportes">Modalidades Esportivas</a>
            </nav>
            ${content}
            <div class="footer">
                <p>Módulo de Infraestrutura - Engenharia de Software II | IFMA Campus Caxias</p>
            </div>
        </div>
    </body>
    </html>
`;

// Rota Principal (/) - Apresentação da Plataforma Kinesis
app.get('/', (req, res) => {
    const content = `
        <h1>Plataforma Kinesis</h1>
        <h2>Gestão Inteligente para Clubes Esportivos</h2>
        <p>Bem-vindo ao ecossistema <strong>Kinesis</strong>. Nossa aplicação foi projetada para simplificar a administração de agremiações, automatizar o controle de membros, gerenciar treinos e otimizar a escalabilidade de clubes esportivos modernos.</p>
        <p>Atualmente, o sistema está operando em um ambiente containerizado de microsserviços de alta disponibilidade.</p>
        
        <h3>Recursos do Sistema:</h3>
        <ul>
            <li>Controle financeiro e gerenciamento de mensalidades.</li>
            <li>Agendamento de quadras, campos e horários de treino.</li>
            <li>Acompanhamento de desempenho e fichas de atletas.</li>
        </ul>
    `;
    res.send(layoutHTML('Kinesis - Gestão Esportiva', content));
});

// Rota /sobre - Contextualização da Infraestrutura e do Objetivo do Projeto
app.get('/sobre', (req, res) => {
    const content = `
        <h1>Sobre o Projeto Kinesis</h1>
        <p>A plataforma <strong>Kinesis</strong> nasce como uma solução inovadora voltada para a modernização da gestão esportiva, integrando tecnologia de ponta ao dia a dia de atletas e administradores.</p>
        
        <h3>Arquitetura e Infraestrutura DevOps:</h3>
        <p>Para garantir que o sistema aguente múltiplos acessos simultâneos em dias de jogos e eventos, estruturamos a aplicação utilizando:</p>
        <ul>
            <li><strong>Node.js + Express:</strong> Camada de microsserviço responsável pela lógica de negócio e rotas.</li>
            <li><strong>Nginx (Proxy Reverso):</strong> Atua na linha de frente recebendo as requisições na porta externa 8080 e distribuindo a carga de forma segura para o container da aplicação.</li>
            <li><strong>Docker & Docker Compose:</strong> Isolamento completo do ambiente, garantindo que o software funcione de forma idêntica desde o computador de desenvolvimento até o servidor de produção.</li>
        </ul>
    `;
    res.send(layoutHTML('Kinesis - Sobre o Projeto', content));
});

// Rota /esportes - Modalidades Oferecidas pela Plataforma
app.get('/esportes', (req, res) => {
    const content = `
        <h1>Modalidades Esportivas Suportadas</h1>
        <p>A Kinesis é altamente customizável e oferece painéis específicos de gerenciamento para diversos esportes:</p>
        
        <ul>
            <li><strong>Futebol e Futsal:</strong> Controle de escalação, estatísticas de gols, cartões e gerenciamento de campeonatos internos.</li>
            <li><strong>Vôlei (Quadra e Praia):</strong> Gestão de torneios em dupla ou equipes, além de agendamento automatizado de redes.</li>
            <li><strong>Basquete:</strong> Painel tático e histórico de pontuação/desempenho individual por atleta.</li>
            <li><strong>Natação:</strong> Cronometragem, controle de raias por turmas e níveis de proficiência.</li>
            <li><strong>Artes Marciais:</strong> Gerenciamento de turmas, exames de faixa e controle de presença.</li>
        </ul>
        <p><em>Novas modalidades podem ser acopladas à plataforma através de módulos adicionais.</em></p>
    `;
    res.send(layoutHTML('Kinesis - Esportes Oferecidos', content));
});

app.listen(port, () => {
    console.log(`Aplicação Kinesis rodando com sucesso na porta ${port}`);
});
