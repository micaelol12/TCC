# 8values + textos

## Workspace do VS Code

Abra [8values-app.code-workspace](8values-app.code-workspace) em **Arquivo → Abrir Workspace do Arquivo** para trabalhar somente com a pasta `app` no explorador. O terminal inicia nessa pasta e o Python padrão é `api/.venv/Scripts/python.exe`. O repositório Git continua sendo o mesmo do TCC; alguns testes de paridade ainda precisam dos notebooks e de `tcc_lib` na pasta superior.

Em **Terminal → Executar Tarefa**, selecione **App: iniciar site e API** (site na porta 5173, API na 8000) ou **Lab: iniciar site e API** (5174 e 8001). Também há tarefas de testes do frontend e build. As tarefas usam os comandos npm documentados abaixo e exigem as dependências já instaladas.

As configurações de depuração incluem o frontend comum/Lab e a API comum/Lab. Para depurar o frontend, inicie primeiro a tarefa do site correspondente. Para depurar a API, use a configuração de depuração no lugar da tarefa da API, evitando duas instâncias na mesma porta.

## Atualização automática no FastAPI Cloud

O workflow [Publicar site e API](../.github/workflows/deploy-fastapi-cloud.yml) compila somente o site comum e publica o pacote `app` no FastAPI Cloud a cada push na branch `main`. Também pode ser iniciado em **Actions > Publicar site e API > Run workflow** no GitHub. Antes de publicar, gera o pacote Python e testa a página inicial, a navegação, os arquivos JavaScript/CSS e a API em uma instalação isolada.

Na aplicação já criada no FastAPI Cloud, abra **Tokens > Create Token** e crie um token para o GitHub Actions. Copie também o UUID da aplicação, mostrado ao lado do nome no cabeçalho do painel. No repositório GitHub, abra **Settings > Secrets and variables > Actions > New repository secret** e cadastre:

| Secret | Valor |
|---|---|
| `FASTAPI_CLOUD_TOKEN` | Token de deploy da aplicação |
| `FASTAPI_CLOUD_APP_ID` | UUID completo da aplicação, não o nome ou a URL |

As chaves dos provedores continuam configuradas como secrets no FastAPI Cloud. O workflow usa `app/pyproject.toml` para localizar a API e `app/.fastapicloudignore` para incluir `web/dist` no envio. Renove o secret do token quando ele expirar. Se a aplicação tiver o deploy automático pela integração direta com o GitHub ativado, desative esse fluxo para evitar duas publicações concorrentes; a integração direta ainda não executa o build do frontend.

O `pyproject.toml` também inclui `web/dist` como dados do pacote Python `web`. Isso mantém o site ao lado de `api` quando a aplicação é instalada: enviar a pasta no arquivo de deploy, sozinho, não garante que o build Python a preserve. Sem esses dados, a API pode responder em `/api/health` enquanto `/` retorna `{"detail":"Not Found"}`. Para corrigir uma publicação antiga, envie a correção para `main` e execute o workflow acima; um redeploy direto pela integração GitHub não recompila o site.

Referências: [deploy do frontend](https://fastapicloud.com/docs/builds-and-deployments/frontend/) e [tokens de deploy](https://fastapicloud.com/docs/advanced-features/deploy-tokens/).

## Usabilidade

O rascunho de análise (título, texto e modo) e o histórico permanecem na sessão da aba, inclusive ao navegar ou recarregar. Se o navegador bloquear a gravação, a interface avisa e mantém uma cópia em memória durante a navegação; recarregar pode perder essa cópia. Fechar a aba encerra a sessão. Descartar rascunhos, apagar dados e substituir um rascunho existente exigem confirmação com descrição do alcance da ação.

A revisão do teste mostra enunciados e respostas e permite editar e voltar diretamente ao resumo. A ajuda “Como escolher o processamento?” explica os métodos; os nomes não indicam uma escala de precisão. `npm run test:usability` verifica esses fluxos no Chrome com perfil temporário e API simulada, sem chamadas a provedores.

O [roteiro com 16 casos de teste](CASOS_TESTE_USABILIDADE.md) inclui pré-condições, passos, resultados esperados e evidências da execução. `npm run test:usability` atualiza esse roteiro e gera o painel visual em `test-results/usability/index.html`. Use `npm run preview:usability` para abrir o painel em `http://127.0.0.1:5188/`, ou `npm run test:usability:visual` para acompanhar os casos no navegador.

## Sobre o aplicativo

A versão oficial do site e da extensão usa [`api/analysis-config.json`](api/analysis-config.json), com todos os parâmetros do algoritmo disponíveis no Lab. Edite o arquivo e reinicie a API para aplicar. [Campos, prioridade das configurações e modelos](CONFIGURACAO.md).

Para experimentar parâmetros do algoritmo, modelos e chaves da API na edição **8values Lab**, consulte [o guia da versão de teste](LAB.md). Inicie com `npm run api:lab` e `npm run dev:lab` em terminais separados; gere o pacote com `npm run build:lab` e `npm run package:lab`.

O Lab possui uma aba **API keys** para chaves Maritaca e Gemini por sessão e registra automaticamente todas as execuções de análise em `lab_executions`, no banco Lab, incluindo texto e resultado. Os parágrafos abaixo sobre armazenamento somente por report descrevem a edição comum. [Chaves, modelos e registros do Lab](LAB.md).

Aplicativo React + TypeScript e API FastAPI para o questionário 8values e análise de textos políticos em quatro eixos.

Desde o pipeline `jev-escalas-ordinal-11`, o prompt classifica as posições políticas expressas no trecho selecionado, independentemente de quem as enuncia, incluindo definições impessoais e declarações atribuídas a terceiros. Não é necessário que o autor ou narrador concorde com a fala citada. Uma definição que apresenta soberania e autodeterminação como princípios do nacionalismo deve apontar para Nação; um relato de que um candidato defende a prioridade nacional e a saída de instituições supranacionais também deve apontar para Nação. O formato descritivo ou a atribuição a terceiros, sozinhos, não justificam `sem_posicao`. Negações e críticas são interpretadas pelo sentido, sem transformar rejeição em defesa; posições opostas são avaliadas conforme sua predominância. A premissa vale para JEV e LLM, não define intensidade nem cria evidência nos demais eixos. A mudança requer nova validação com provedores reais; testes locais verificam a integração e a paridade, sem comprovar a classificação semântica.

Desde `jev-escalas-ordinal-12`, o contexto geral do prompt pode ser editado em `contexto_posicao_politica` no JSON da API ou no campo **Contexto da classificação política** do Lab. O valor efetivo acompanha o resultado, o hash e os presets; JEV, LLM e auditoria de evidências usam o mesmo contexto.

A análise de texto usa [`api/analysis-config.json`](api/analysis-config.json) como única fonte de definições do app: `axis_specs` contém temas e descrições dos polos, `escala` contém níveis e rubricas, e `contexto_posicao_politica` contém o contexto geral. API comum e Lab leem o mesmo arquivo. A opção de cinco níveis é uma projeção da escala configurada de nove níveis, sem rubricas independentes. A pontuação é `100 × valor` da alternativa e o documento recebe a média dos trechos válidos. Respostas novas usam `schema_version: "3"`, snapshot completo, hash e contagens por chave. Desde `jev-escalas-ordinal-13`, as definições dos eixos também acompanham a configuração e seu hash. Resultados históricos preservam os snapshots e hashes anteriores. O notebook continua como material de pesquisa; sua geração replica somente regras puras, sem substituir as definições do app.

O guia dos oito valores na aba do teste adapta as descrições do [8values original](https://8values.github.io/). A ideologia mais próxima usa os 52 perfis de [`../tcc/ideologies.json`](../tcc/ideologies.json) e a distância definida em [`../TCC.ipynb`](../TCC.ipynb): quadrado das diferenças nos eixos econômico e civil, e expoente `1.73856063` nos eixos diplomático e social. É uma correspondência exploratória, menos precisa que os quatro eixos segundo o próprio 8values. Na análise de texto ela só aparece quando os quatro eixos têm estimativa; as classificações feitas por IA podem conter erros.

## Rodar localmente

Requisitos: Node.js 22.18+ (recomendado 24+), Python 3.11+ e acesso aos serviços para os modos de análise. Na pasta `app`:

```powershell
npm ci
npm run dev
```

Em outro terminal, na pasta `app/api`:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Com o ambiente Python preparado, você também pode iniciar a API normal na pasta `app` com `npm run api`. O script usa o Python de `api/.venv` quando disponível, desativa os controles Lab e inicia na porta 8000.

A API carrega automaticamente o `.env` na raiz do projeto TCC e, se existir, `app/api/.env`. Configure `TYPESAFE_API_KEY` e `MARITACA_API_KEY` nesses arquivos. A prioridade é: variáveis já definidas no processo, depois `app/api/.env`, depois o `.env` da raiz. Não é necessário exportar as chaves no terminal. Reinicie a API depois de alterar o arquivo; no painel da extensão, use **Verificar conexão e modos**.

O Vite abre o frontend e encaminha `/api` à porta 8000. O workspace reúne `web`, `shared` e `extension`; instale as dependências na pasta `app`. Para servir um único pacote web, execute `npm run build --workspace=8values-textos` em `app` e inicie a API; ela servirá `web/dist` quando a pasta existir. `GET /api/capabilities` indica quais modos estão disponíveis conforme as chaves configuradas. Sem chaves, o questionário funciona e a análise fica indisponível.

## Extensão Chrome e Edge

A extensão oferece **Analisar com 8values** no menu de seleção de textos de páginas HTTP/HTTPS. O painel lateral recebe o trecho para revisão; somente o botão **Analisar texto** envia o texto e o modo para a API. Componentes, eixos, questionário e cliente HTTP são compartilhados com o site.

Na pasta `app`, execute:

```powershell
npm run build
npm run package:extension
```

Carregue `app/extension/dist` como extensão descompactada em `chrome://extensions` ou `edge://extensions`, com o modo de desenvolvedor ativado. O pacote ZIP fica em `app/extension/artifacts`. Inicie a API na porta 8000 antes de analisar. [Instalação, configuração e dados da extensão](extension/README.md).

Para comparar com seu teste, abra **Meu resultado** no site e clique em **Usar resultado na extensão**. O painel de **Comparação** recebe o perfil automaticamente, sem exportar arquivos. O perfil fica salvo localmente entre sessões até você usar **Apagar perfil** na extensão. Após atualizar a extensão, recarregue também o site. A exportação e importação JSON continuam disponíveis. O perfil não é enviado à API.

| Modo | Serviço | Variáveis necessárias |
|---|---|---|
| Classificação direta (`low`) | JEV | `TYPESAFE_API_KEY` |
| Classificação com revisão (`medium`) | JEV e revisão Sabiá quando necessária | `TYPESAFE_API_KEY`, `MARITACA_API_KEY` |
| Modelo de linguagem (`high`) | Sabiá | `MARITACA_API_KEY` |

Os campos `jev_model` e `llm_model` do arquivo de parâmetros (ou as substituições `JEV_MODEL` e `LLM_MODEL` no ambiente) permitem mudar os padrões `jev-1.13.0` e `sabia-4`. Gemini também é aceito com `GEMINI_API_KEY` no servidor; veja o guia de configuração. Confira a disponibilidade e o contrato das contas antes de usar. A API não contém modo de demonstração com classificações inventadas.

## Limites e dados

Por padrão, um envio admite 60.000 caracteres, 12.000 tokens e 20 trechos de cerca de 600 tokens, com prazo total de 120 segundos. Há até dois trechos em paralelo por análise e três análises simultâneas. Configure `MAX_CHARS`, `MAX_TOKENS`, `MAX_CHUNKS`, `ANALYSIS_TIMEOUT_SECONDS`, `CONCURRENT_CHUNKS` e `CONCURRENT_REQUESTS`.

As respostas individuais do teste ficam apenas em `sessionStorage` durante o preenchimento. O resultado agregado pode ficar em `localStorage` ou somente em memória, conforme escolha ao concluir. O histórico de análises fica em `sessionStorage` durante a sessão da aba, inclusive ao navegar pelo app ou recarregar a página. O corpo de `POST /api/analyze` contém somente `text` e `processing_level`; o servidor não recebe respostas, perfil ou comparação. A análise comum não é gravada no banco; o armazenamento ocorre quando o usuário confirma um report. O vocabulário do tokenizador está incluído no pacote, sem download durante requisições.

## Reports de classificação

No site e na extensão, **Relatar problema na classificação** abre uma confirmação com prévia do texto, análise completa e comentário opcional de até 2.000 caracteres. O aviso declara que o trecho, a análise e o comentário serão armazenados no banco para posterior avaliação pela equipe responsável. A caixa **Estou ciente e concordo com o envio e o armazenamento desses dados** começa desmarcada; somente **Enviar relato** faz o envio. Cancelar não envia dados.

`POST /api/reports` recebe `submission_id` (UUID), `text`, `analysis`, `comment`, `client` (`web` ou `extension`), `storage_consent: true` e `notice_version: "1"`. Usa o texto original associado ao resultado selecionado e não chama provedores novamente. Perfil, respostas do questionário, comparação, título e domínio/URL de origem não entram no report. O resultado é um snapshot enviado pelo cliente, sem garantia de autenticidade da classificação.

A rota retorna `201` com `report_id`, `received_at` (UTC) e `status: "pending"` após confirmar a transação. Uma tentativa repetida com o mesmo UUID e conteúdo retorna `200` com o recibo original; conteúdo diferente com o mesmo UUID retorna `409`. A interface preserva o identificador em tentativas manuais enquanto o resultado estiver aberto, inclusive ao fechar e reabrir o modal. Editar o comentário após uma tentativa cria um novo report. Fechar o painel, recarregar ou trocar o resultado reinicia esse estado da interface; não há reenvio automático.

SQLite cria o arquivo `app/api/data/reports.sqlite3` e a tabela `classification_reports` no primeiro report aceito. `REPORTS_DB_PATH` permite usar outro caminho persistente. Há limite de 2 MB para o corpo, os limites configurados de texto/trechos e `REPORTS_HOURLY_REQUESTS=60` tentativas válidas por hora no processo. Falha de armazenamento retorna `503`, sem confirmar sucesso ou expor conteúdo. A base é ignorada pelo Git e não é servida pelo frontend.

Para exportar reports pendentes em JSONL, execute na pasta `app/api`:

```powershell
python scripts/export_reports.py --output reports.jsonl
# Opcional: --database CAMINHO --status pending|reviewed|all
```

A exportação abre o banco somente para leitura e recusa sobrescrever uma saída existente. A equipe consulta os dados localmente; não existe rota pública de listagem. O status inicial é `pending`; um painel e fluxo de revisão ficam para uma etapa posterior. Limpar histórico, dados locais ou desinstalar a extensão não apaga reports já enviados. Configure retenção, acesso restrito e backup do banco e das exportações conforme o ambiente antes da distribuição pública; o limite por processo deve ser acompanhado pela proteção do serviço publicado.

O texto enviado vai para TypeSafe no modo baixo, TypeSafe e eventualmente o provedor LLM configurado no médio, ou o provedor LLM configurado no alto. Maritaca é o padrão; Gemini pode ser configurado. A checagem semântica de evidências também usa TypeSafe no modo alto quando habilitada. A aplicação não controla a retenção feita por esses provedores. Antes da publicação, revise políticas, contratos, transferência internacional, HTTPS, configuração do proxy e logs de infraestrutura. O corte de 16 trechos válidos por eixo para evidência suficiente é uma escolha metodológica do notebook, mantida aqui mesmo em textos curtos.

## Organização do site e da extensão

O painel da extensão separa a sessão e as capturas (`useExtensionSession`), o perfil local (`useExtensionProfile`) e o envio de análises (`useExtensionAnalysis`). Os componentes de histórico, seleção pendente e perfil ficam em `extension/src/sidepanel/components`. O site separa as regras e a persistência do questionário em `quizSession.ts`, o estado React em `useQuizSession` e as telas de pergunta e revisão em componentes próprios.

Site e extensão compartilham a consulta de capacidades da API, as ações dos resultados, os componentes de evidências e os campos de configuração do Lab. Esses componentes ficam em `shared/src/components`, com os detalhes de evidências em `evidence/` e os parâmetros do Lab em `experiment/`.

## Organização do pipeline

Em `api/app/pipeline`, `domain.py` concentra as decisões de relevância, polaridade e revisão. As rubricas ficam em `rubrics.py`, a leitura de probabilidades em `probabilities.py` e a conferência literal de citações em `quotes.py`. `strategies.py` coordena JEV e LLM; `evidence.py` separa busca de citações e auditoria semântica; `aggregation.py` reúne as estimativas e os diagnósticos por eixo. Os consumidores importam diretamente as funções dos módulos responsáveis, usando os nomes atuais.

Os testes de paridade comparam as regras com o notebook, incluindo empates, arredondamento das probabilidades e escalas com códigos arbitrários. `python scripts/replicate_notebook_scales.py`, executado na raiz do projeto, agora exporta referências para `app/api/.runtime/notebook-reference`, sem sobrescrever o pipeline refatorado. Use `--output-dir` para outro diretório de referência. Incorpore mudanças das regras nos módulos da API e execute os testes de paridade. O sentenciador continua sendo gerado por `scripts/replicate_sentence_rules.py` a partir de `tcc_lib/segmentacao.py`.

## Testar

Para comparar os níveis atuais com a cascata em diferentes limiares de confiança JEV, use [benchmark_reasoning.py](api/scripts/benchmark_reasoning.py). Na raiz do projeto, execute `python app/api/scripts/benchmark_reasoning.py` para mostrar o plano; `--live --repeats 2` executa as chamadas reais. O script gera somente resultados JSONL, resumo CSV e relatório Markdown, com acurácia conjunta, relevância, direção, chamadas e latência. `--summarize PASTA` recalcula o resumo e o relatório sem chamar provedores.

```powershell
# app — site, cliente compartilhado e extensão
npm run build
npm test

# navegadores instalados; perfis temporários, API simulada, sem uso de provedores
npm run test:browser -- chrome
npm run test:browser -- edge
# Report no site e na extensão, com API simulada
npm run test:reports -- chrome
npm run test:reports -- edge

# app/api, no ambiente Python com requirements-test.txt instalado
python -m pip install -r requirements-test.txt
python -m unittest discover -s tests -v
```

Os testes usam provedores simulados; nenhuma chamada externa é feita. A validação real de custo, latência, modelos e qualidade dos três modos depende de credenciais e de textos independentes das perguntas e das rubricas. Veja [avisos de terceiros](THIRD_PARTY_NOTICES.md) para atribuições do questionário e do tokenizador.
