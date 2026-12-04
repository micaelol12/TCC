# Podcast — versão em conversa

Roteiro preparado para duas vozes neurais em português brasileiro. Mantém o conteúdo dos cinco episódios e acrescenta perguntas e transições de conversa. O áudio desta versão ainda não foi gerado.

Para gerar a narração, este roteiro será enviado ao serviço de voz da Microsoft em speech.platform.bing.com. O PDF original não precisa ser enviado.

Fonte: C:\Users\User\Desktop\tcc_bcc_2026_2_MicaelConti.pdf

## 01. O problema e os quatro eixos

Páginas de referência: 1–7.

**Apresentadora:** Oi! Hoje a gente vai conversar sobre o TCC de Micael Conti e entender a ideia por trás do sistema de análise de propostas políticas. Vamos ligar os conceitos ao funcionamento e, depois, olhar os resultados com cuidado. No fim de cada parte, tem uma pergunta com uma pausa para você tentar responder. Bora começar?

**Apresentadora:** Vamos começar pela pergunta principal: que problema esse sistema tenta resolver?

**Explicador:** A pergunta que motiva o trabalho é simples: como ajudar uma pessoa a relacionar o conteúdo de uma proposta política com suas próprias preferências? Ter acesso a muitas informações não significa conseguir interpretá-las. Os textos podem ser técnicos, extensos ou difíceis de comparar. O sistema desenvolvido procura apoiar essa leitura, organizando posições expressas em textos e comparando os resultados com o perfil do usuário.

**Apresentadora:** E como essa ideia se transforma nos objetivos do trabalho?

**Explicador:** O objetivo geral é classificar posicionamentos políticos e compará-los ao perfil ideológico individual. Os objetivos específicos envolvem implementar um questionário, desenvolver uma arquitetura híbrida de classificação, avaliar qualidade, latência e consumo dos modelos, e apresentar resultados interpretáveis. Para lembrar, pense em quatro verbos: identificar o perfil, classificar o texto, avaliar o sistema e explicar o resultado.

**Apresentadora:** Para comparar o texto com o usuário, primeiro é preciso representar o perfil dele. Como isso funciona?

**Explicador:** A representação escolhida foi a do teste oito valores, chamado no trabalho de oito valores. Ele utiliza setenta perguntas, com cinco alternativas que vão de discordo totalmente a concordo totalmente. As respostas têm pesos nos eixos. Esses pesos são somados e normalizados. O resultado é um perfil com quatro dimensões, cada uma formada por dois polos cujos percentuais somam cem.

**Explicador:** No eixo econômico, os polos são igualdade e mercado. No diplomático, nação e globo. No eixo estatal, também chamado civil, liberdade e autoridade. No social, tradição e progresso. Em vez de reduzir uma pessoa a um único rótulo, essa representação mostra combinações entre dimensões diferentes. O rótulo ideológico sugerido pelo questionário é aproximativo. O próprio trabalho destaca que o oito valores não é um instrumento acadêmico formalmente validado.

**Apresentadora:** Então o perfil do usuário e a classificação do texto vêm de processos diferentes?

**Explicador:** Uma distinção ajuda a entender o projeto. O perfil do usuário vem das respostas ao questionário. Já o posicionamento do texto é estimado pelos classificadores. Depois, o sistema aproxima essas duas representações para uma comparação descritiva. A pontuação de um texto em determinado polo não representa uma probabilidade de esse texto estar certo. Também não comprova a identidade política de quem o escreveu. Ela representa a posição identificada segundo os critérios adotados.

**Apresentadora:** Agora vamos à inteligência artificial. Qual é o papel de cada modelo?

**Explicador:** A arquitetura combina dois tipos de modelo. O primeiro, o Jév, é um modelo geral de decisão. Ele recebe um contexto e perguntas com respostas delimitadas, retornando decisões estruturadas e informações probabilísticas. Já o Sabiá quatro é um grande modelo de linguagem. No projeto, ele revisa os casos encaminhados pela etapa inicial. A expressão sistema um e sistema dois descreve esses papéis: uma decisão inicial direta e uma análise adicional para os casos selecionados.

**Apresentadora:** E como a proposta se conecta com os trabalhos que já existiam?

**Explicador:** A literatura discutida no TCC oferece três conexões. Há trabalhos que usam modelos de linguagem para estimar ideologia em notícias. Há pesquisas que classificam discursos parlamentares brasileiros, mas apontam limitações de um único eixo esquerda e direita. E há estudos de cascatas que aceitam decisões confiantes do Jév e encaminham outras a um modelo de apoio. O projeto reúne classificação em várias dimensões, encaminhamento seletivo e uma interface de comparação com o perfil pessoal.

**Apresentadora:** Vamos fazer uma pausa para revisar? Quais são os quatro eixos e por que o trabalho adotou uma representação com várias dimensões?

*Pausa de 6 segundos para responder.*

**Explicador:** Os eixos são econômico, diplomático, estatal e social. Seus pares são igualdade e mercado; nação e globo; liberdade e autoridade; tradição e progresso. A representação permite descrever posições em dimensões distintas, em vez de resumir tudo em um único rótulo. Guarde também a limitação: essa escolha oferece uma estrutura operacional, mas não elimina a complexidade da ideologia política. No próximo episódio, vamos acompanhar como um texto vira uma classificação.

## 02. Do texto à classificação

Páginas de referência: 8–13.

**Apresentadora:** Já entendemos a ideia geral. Agora, imagine que eu colei um texto no sistema. O que acontece primeiro?

**Explicador:** Antes de chamar os modelos, o sistema divide o documento em trechos. A segmentação utiliza o tokenizador Punkt, da biblioteca N L T K, com parâmetros para português e regras complementares. As sentenças são agrupadas com tamanho-alvo de quinhentos tokens, sem sobreposição. O sistema procura preservar parágrafos e mantém inteira uma unidade que sozinha ultrapasse esse tamanho. Portanto, quinhentos tokens são um alvo de agrupamento, e não um limite rígido.

**Explicador:** Token é a unidade usada na contagem de entrada dos modelos. O trabalho utiliza a biblioteca tiktoken com a codificação informada no PDF. O detalhe importante para a revisão é a sequência: primeiro segmentar, depois analisar os trechos de forma concorrente, e por fim agregar os resultados por eixo.

**Apresentadora:** Depois de dividir o texto, quais perguntas o modelo precisa responder?

**Explicador:** Para cada trecho e cada eixo, o Jév responde duas perguntas. A primeira é de relevância: existe conteúdo substantivo sobre o tema desse eixo? A segunda é de polaridade: qual posição está expressa, em qual direção e com qual intensidade? Relevância e polaridade são separadas porque falar de economia não significa necessariamente defender igualdade ou mercado. Um diagnóstico sobre emprego pode tratar do tema sem apresentar uma posição predominante.

**Apresentadora:** E como o sistema diferencia uma preferência leve de uma proposta mais radical?

**Explicador:** A polaridade usa nove categorias. Há quatro intensidades para um polo, quatro para o outro e uma categoria central chamada sem posição. Os níveis vão de menos quatro a mais quatro. A intensidade representa o alcance e a profundidade da proposta. Ela não representa o entusiasmo da linguagem nem a confiança do modelo. Uma medida pontual pode ter intensidade leve ou moderada. Uma transformação ampla e estrutural pode receber uma intensidade mais forte, conforme a rubrica daquele eixo.

**Explicador:** No exemplo econômico, priorizar famílias de menor renda em vagas já existentes tem alcance limitado. Uma reforma que combina vários instrumentos redistributivos tem alcance maior. O critério é o conteúdo da proposta. Palavras enfáticas, sozinhas, não justificam uma classificação extrema.

**Apresentadora:** Um texto pode citar uma opinião só para criticá-la. Como esse cuidado aparece nas instruções?

**Explicador:** As instruções consideram posições expressas no trecho, inclusive falas citadas ou atribuídas a terceiros. Isso exige cuidado na interpretação do resultado: o sistema pode identificar uma posição presente numa citação sem afirmar que o narrador concorda com ela. As instruções também orientam a interpretar negações pelo sentido. Rejeitar uma posição não deve ser convertido automaticamente em defender o polo oposto. Cada eixo é analisado separadamente, sem inventar posições sobre temas ausentes.

**Apresentadora:** Na hora de interpretar as probabilidades do Jév, há um detalhe importante. Como ele escolhe a direção?

**Explicador:** Há um detalhe técnico na escolha da polaridade do Jév. O sistema soma as probabilidades das quatro intensidades de cada polo. Depois compara três grupos: polo A, polo B e sem posição. Primeiro decide o grupo predominante. Se um polo vencer, escolhe a intensidade de maior probabilidade dentro dele. Empates entre grupos tornam a decisão indeterminada. Empates entre intensidades do mesmo polo recebem provisoriamente a menor intensidade e são sinalizados para revisão.

**Explicador:** Por que não escolher simplesmente a maior probabilidade entre as nove alternativas? Porque a evidência de um polo pode estar distribuída entre várias intensidades. A decisão em duas etapas separa a direção da escolha da intensidade. Essa é uma das ideias técnicas que vale conseguir explicar sem depender de fórmulas.

**Apresentadora:** Quando a análise passa para o Sabiá, o que ele recebe e o que precisa devolver?

**Explicador:** O Sabiá quatro recebe os critérios dos eixos solicitados e o trecho a classificar. Sua resposta estruturada contém o eixo, a relevância, o nível e uma evidência textual. O esquema é definido com Pydantic. O prompt trata o texto analisado como dado e pede que o modelo avalie somente os eixos solicitados. Para um eixo relevante, exige uma passagem literal contínua de pelo menos quatro palavras.

**Apresentadora:** Por que o Sabiá quatro foi escolhido?

**Explicador:** O modelo Sabiá quatro foi escolhido após um teste exploratório. Cada modelo comparado classificou dez vezes o mesmo texto. O Sabiá apresentou o menor desvio padrão médio, de dois vírgula oitenta e quatro, e tempo mediano de aproximadamente um segundo. O resultado apoiou sua escolha pela estabilidade naquele teste. Isso não demonstra que ele seja o melhor modelo para qualquer texto ou tarefa.

**Apresentadora:** Pergunta de revisão. Qual é a diferença entre um eixo irrelevante, um eixo relevante sem posição e uma abstenção?

*Pausa de 6.5 segundos para responder.*

**Explicador:** Irrelevante significa que não foi identificado conteúdo substantivo sobre o tema. Relevante sem posição significa que o tema está presente, mas não há predominância direcional segundo a rubrica. Abstenção significa que não foi possível estabelecer uma decisão válida. Esses estados têm efeitos diferentes no cálculo. O centro pode contribuir com cinquenta pontos. Irrelevância e abstenção ficam fora da média. No próximo episódio, vamos estudar quando ocorre a revisão e como se calcula a pontuação final.

## 03. A cascata e o cálculo dos resultados

Páginas de referência: 7–8 e 13–15.

**Apresentadora:** Vamos montar a cascata na cabeça. O segundo modelo revisa o texto inteiro toda vez?

**Explicador:** O princípio da cascata é reservar a revisão para os casos que não atendem aos critérios de aceitação. O encaminhamento acontece individualmente por eixo. Um mesmo trecho pode manter a decisão do Jév no econômico e passar pelo Sabiá no diplomático. Assim, revisar um trecho não significa necessariamente repetir a análise dos quatro eixos.

**Apresentadora:** Como o sistema decide que a primeira resposta precisa de revisão? Vamos por partes.

**Explicador:** O trabalho utiliza três critérios. O primeiro é a margem de relevância. Ela é o valor absoluto da diferença entre a probabilidade de ser relevante e a de não ser relevante. O limiar mínimo é zero vírgula sessenta. Como exemplo didático, probabilidades de zero vírgula noventa e zero vírgula dez produzem uma margem de zero vírgula oitenta. Já zero vírgula cinquenta e cinco contra zero vírgula quarenta e cinco produzem uma margem de zero vírgula dez, que fica abaixo do limiar.

**Explicador:** O segundo critério é a margem de direção. Depois de formar os grupos polo A, polo B e sem posição, calcula-se a diferença entre o maior e o segundo maior valor. O mínimo é zero vírgula vinte. Esse critério procura distinguir uma direção claramente predominante de uma disputa mais próxima entre grupos.

**Explicador:** O terceiro é o suporte de intensidade. Quando um polo direcional é selecionado, divide-se a probabilidade da intensidade escolhida pela probabilidade total daquele polo. O mínimo é zero vírgula cinquenta. A ideia é verificar se a intensidade escolhida concentra suporte suficiente dentro do polo. Relevância, direção e intensidade respondem a perguntas diferentes; por isso têm verificações diferentes.

**Explicador:** Os limites foram definidos após testes exploratórios. A relevância é verificada primeiro. Para trechos considerados relevantes, verifica-se também a direção e, quando aplicável, a intensidade. Se algum critério aplicável ficar abaixo do limite, se houver empate ou uma resposta inválida, o eixo é encaminhado ao Sabiá quatro. A resposta validada do Sabiá substitui as decisões do Jév naquele eixo. Os demais eixos podem continuar com suas decisões iniciais.

**Apresentadora:** Esses critérios sempre garantem uma classificação no final?

**Explicador:** A revisão não garante um resultado válido. Se a resposta continuar inválida após as tentativas previstas, se não houver decisão definida ou se a evidência exigida não puder ser localizada no trecho, ocorre uma abstenção. A evidência do modelo de linguagem deve corresponder a uma passagem contínua, admitindo normalizações de formatação. Uma decisão em abstenção não recebe pontuação.

**Apresentadora:** E quando a decisão do Jév é mantida, como aparecem as evidências?

**Explicador:** Para classificações relevantes mantidas pelo Jév, há uma busca complementar de evidência. O modelo escolhe uma passagem e avalia se existe suporte textual para a posição e a intensidade. O registro da passagem exige valor de pelo menos zero vírgula setenta nessa avaliação. Há também uma checagem semântica das evidências, inclusive das retornadas pelo modelo de linguagem, para avaliar se sustentam, contradizem ou são insuficientes para a classificação.

**Explicador:** Aqui há uma diferença que merece atenção. A verificação da passagem exigida na resposta do Sabiá pode impedir que sua decisão seja aceita. Já a busca complementar e a checagem semântica descritas no trabalho têm caráter documental: não alteram as classificações nem as pontuações agregadas. Mostrar uma evidência ajuda a conferir a interpretação, mas não transforma automaticamente a classificação em verdade.

**Apresentadora:** Agora vem a conta que aparece na tela. Como os níveis se transformam em percentuais?

**Explicador:** Agora o cálculo. Os níveis de menos quatro a mais quatro são convertidos linearmente para zero a cem. Cada passo vale doze vírgula cinco pontos. Menos quatro corresponde a zero para o polo A; zero corresponde a cinquenta; mais quatro corresponde a cem. Em cada eixo, o sistema calcula a média aritmética dos trechos relevantes e com nível definido. Cada trecho tem o mesmo peso. O valor do polo B é o complemento do polo A em relação a cem.

**Apresentadora:** Vamos fazer um exemplo com números pequenos para fixar?

**Explicador:** Vamos fazer uma conta didática. Imagine dois trechos válidos no mesmo eixo, com níveis mais dois e zero. Eles se transformam em setenta e cinco e cinquenta. A média é sessenta e dois vírgula cinco para o polo A e trinta e sete vírgula cinco para o polo B. Se um terceiro trecho for irrelevante, ele fica fora da conta. Se nenhum trecho tiver uma contribuição válida, o eixo fica sem pontuação; não recebe cinquenta automaticamente.

**Explicador:** As pontuações agregadas recebem rótulos descritivos por faixas, seguindo as denominações adotadas do oito valores. No eixo econômico, por exemplo, a faixa de quarenta a sessenta recebe o rótulo centrista. Os resultados aparecem em barras e gráfico radar, com informações dos trechos e evidências quando disponíveis. A comparação com o perfil do usuário considera somente os eixos com estimativa válida e apresenta a diferença das pontuações por eixo.

**Apresentadora:** E como tudo isso foi disponibilizado para quem vai usar o sistema?

**Explicador:** Na implementação, a classificação usa Python e uma API com FastAPI. O site e a extensão usam React e TypeScript. O questionário e o perfil ficam no navegador, e a comparação é feita no cliente. Os textos enviados para análise seguem para os serviços de inteligência artificial do modo selecionado. Há três modos: somente Jév, cascata com revisão e somente modelo de linguagem. Relatos de problemas dependem de consentimento explícito e são armazenados em SQLite.

**Apresentadora:** Antes de avançar, tente lembrar os três limites da cascata: relevância, direção e intensidade.

*Pausa de 6 segundos para responder.*

**Explicador:** Os limites são zero vírgula sessenta para relevância, zero vírgula vinte para direção e zero vírgula cinquenta para intensidade. Para memorizar: sessenta, vinte, cinquenta. E a regra principal: encaminhar por eixo quando um critério aplicável não for atendido, preservando as decisões aceitas nos demais eixos. No próximo episódio, vamos interpretar os números da avaliação.

## 04. Resultados e como interpretar as métricas

Páginas de referência: 16–17.

**Apresentadora:** Chegamos aos resultados. Antes de olhar os percentuais, o que exatamente foi avaliado?

**Explicador:** A avaliação principal utilizou os setenta enunciados do questionário oito valores. Cada enunciado foi analisado nos quatro eixos. Setenta vezes quatro resulta em duzentos e oitenta pares de avaliação. A referência veio dos efeitos originais das perguntas: o sinal positivo ou negativo indicou a direção esperada, e o efeito zero foi tratado como ausência de relevância para aquele eixo.

**Explicador:** Essa referência avalia a concordância com a estrutura do questionário. Ela não oferece uma correspondência validada com as nove intensidades do sistema. Portanto, a avaliação quantitativa se concentrou em relevância e direção. A intensidade não foi validada quantitativamente por esse experimento.

**Apresentadora:** Quais métricas a gente precisa distinguir para não interpretar os resultados errado?

**Explicador:** São três métricas. Acerto de relevância verifica se a relação entre enunciado e eixo foi reconhecida corretamente. Acerto de direção considera os cento e dezesseis pares esperados como relevantes e exige o polo correto. Nesses pares, uma saída irrelevante, sem posição ou em abstenção conta como insucesso. O acerto conjunto exige a relevância correta e, quando a referência é relevante, também a direção correta.

**Apresentadora:** Então vamos aos números centrais. Como os três modos se saíram?

**Explicador:** Agora os números centrais. O Jév acertou duzentos e dezenove dos duzentos e oitenta pares, com setenta e oito vírgula vinte e um por cento de acerto conjunto. A cascata acertou duzentos e vinte e um, com setenta e oito vírgula noventa e três por cento. O Sabiá quatro isolado acertou duzentos e vinte e cinco, com oitenta vírgula trinta e seis por cento.

**Explicador:** A cascata acrescentou dois acertos conjuntos em relação ao Jév. O Sabiá isolado teve quatro acertos a mais que a cascata. A distância entre Sabiá e cascata foi de um vírgula quarenta e três ponto percentual de acerto conjunto. Esses resultados descrevem o experimento apresentado; não demonstram equivalência estatística entre as abordagens.

**Apresentadora:** O acerto conjunto conta a história inteira?

**Explicador:** Há um resultado que não pode desaparecer no resumo. No acerto de direção dos pares relevantes, o Jév obteve cinquenta e quatro vírgula trinta e um por cento. O Sabiá obteve cinquenta e seis vírgula zero três por cento. A cascata ficou em cinquenta e um vírgula setenta e dois por cento. Assim, o pequeno ganho de acerto conjunto da cascata sobre o Jév não significou melhora em todas as métricas.

**Apresentadora:** O que explica o ganho em uma métrica e a queda em outra?

**Explicador:** O que ajuda a explicar essa diferença? Na cascata, os falsos positivos de relevância caíram de oito para três, mas os pares relevantes classificados como irrelevantes aumentaram de trinta e nove para quarenta e três. Também houve duas abstenções em pares relevantes. Em outras palavras, a revisão reduziu algumas atribuições indevidas de relevância, mas deixou de reconhecer parte do conteúdo que a referência considerava relevante.

**Explicador:** O desempenho também variou por eixo. Na cascata, o econômico teve oitenta e oito vírgula cinquenta e sete por cento de acerto conjunto. O diplomático, oitenta e dois vírgula oitenta e seis. O estatal, setenta por cento. O social, setenta e quatro vírgula vinte e nove. No social, o Sabiá isolado chegou a oitenta por cento, a maior diferença observada entre ele e a cascata nos eixos. Não houve uma estratégia superior em todos os eixos.

**Apresentadora:** E onde apareceu a vantagem mais clara da cascata?

**Explicador:** A vantagem mais clara da cascata apareceu no uso do Sabiá. As chamadas passaram de setenta, na abordagem isolada, para quarenta e seis, na cascata: redução de trinta e quatro vírgula vinte e nove por cento. Os tokens de entrada passaram de seiscentos e noventa e dois mil e setenta e um para cento e sessenta e dois mil setecentos e noventa e nove. A redução foi de setenta e seis vírgula quarenta e oito por cento.

**Apresentadora:** Por que a redução de tokens foi tão maior que a redução de chamadas?

**Explicador:** Por que a queda de tokens foi maior que a queda de chamadas? Porque, além de fazer menos chamadas, a cascata enviou somente os eixos que precisavam de revisão. O Sabiá isolado recebeu os quatro eixos em todas as chamadas. A latência média por enunciado também foi menor na cascata: aproximadamente um vírgula vinte segundo, contra um vírgula cinquenta e seis segundo do Sabiá isolado.

**Apresentadora:** Dá para chamar esse percentual de economia total do sistema?

**Explicador:** A redução de setenta e seis vírgula quarenta e oito por cento se refere especificamente aos tokens de entrada do Sabiá. Ela não é, por si só, uma medição da economia financeira total do sistema. Para falar do custo completo, seria necessário considerar também os demais consumos, incluindo o Jév. Na apresentação, mantenha claro exatamente o que foi medido.

**Apresentadora:** Pergunta de revisão. A cascata teve o melhor acerto? E qual foi sua principal vantagem observada?

*Pausa de 6.5 segundos para responder.*

**Explicador:** O maior acerto conjunto e o maior acerto de direção foram do Sabiá isolado. A cascata teve menor consumo de tokens de entrada no Sabiá e menor latência média, com acerto conjunto próximo ao dele neste conjunto. Uma boa frase para lembrar é: a cascata mostrou uma troca entre qualidade da classificação e eficiência, e não uma vitória em todas as métricas.

## 05. Limitações, conclusões e revisão para a apresentação

Páginas de referência: 17–18, com revisão das seções anteriores.

**Apresentadora:** Além das perguntas do questionário, houve testes com documentos. Como foi essa parte?

**Explicador:** Além do questionário, o trabalho analisou vinte e oito documentos: dezoito textos pequenos e dez grandes. A segmentação gerou dezoito trechos nos pequenos e quarenta e sete nos grandes, totalizando sessenta e cinco unidades. Cada unidade foi analisada nos quatro eixos, produzindo duzentas e sessenta decisões.

**Explicador:** Dessas decisões, duzentas e cinquenta e seis foram válidas. Houve sessenta e três classificações direcionais, seis casos relevantes sem posição predominante e cento e oitenta e sete classificados como irrelevantes. As quatro decisões restantes foram abstenções, ligadas à impossibilidade de verificar evidências retornadas pelo modelo de linguagem. As decisões válidas dos demais trechos continuaram contribuindo para os resultados.

**Apresentadora:** Que exemplos ajudam a visualizar o comportamento do sistema?

**Explicador:** Os exemplos ilustraram o comportamento do sistema. A privatização de todas as empresas estatais foi classificada no extremo de mercado. A nacionalização e estatização do sistema monetário, financeiro e bancário foi classificada no extremo de igualdade. Já um trecho sobre consultas a distância e integração digital de registros de saúde ficou sem índice nos quatro eixos. Esse caso mostra que um assunto de política pública não precisa receber automaticamente uma direção ideológica.

**Apresentadora:** Se os resultados parecem plausíveis, isso já demonstra que estão corretos?

**Explicador:** Mas atenção ao alcance dessas observações. Os vinte e oito documentos não tinham anotações humanas independentes. Logo, apresentar exemplos plausíveis e contar decisões válidas não permite calcular a acurácia desse conjunto. Uma classificação válida significa que ela atendeu aos critérios de processamento e validação adotados. Isso não comprova que esteja semanticamente correta.

**Apresentadora:** Quais limitações precisam aparecer com clareza na apresentação?

**Explicador:** As limitações principais são a falta de uma base independente de referência para os textos políticos, a ausência de validação da intensidade na avaliação com o questionário, as dificuldades com posições combinadas e com os limites de relevância dos eixos, e a dependência de modelos pagos, que restringiu os testes. Além disso, a utilidade para o usuário ainda precisa ser investigada. O sistema oferece um potencial de apoio à compreensão, mas o TCC não demonstra esse efeito por um estudo com usuários.

**Apresentadora:** E quais seriam os próximos passos para melhorar essa avaliação?

**Explicador:** Os trabalhos futuros propõem construir uma base de textos políticos em português com rótulos humanos de relevância, direção e intensidade. A base deve abranger temas, gêneros textuais e posições diferentes. Também é importante analisar a concordância entre avaliadores e separar conjuntos de treinamento, validação e teste. Outra continuidade é estudar se os usuários entendem as explicações e se a comparação com seu perfil lhes é útil.

**Apresentadora:** Vamos imaginar uma pergunta da banca: explique seu trabalho em menos de um minuto.

**Explicador:** Vamos ensaiar uma explicação curta do trabalho. O sistema identifica posições expressas em textos nos quatro eixos do oito valores e as compara com o perfil do usuário. Para equilibrar desempenho e eficiência, usa o Jév na análise inicial e o Sabiá quatro para revisar eixos que não atendem aos critérios de aceitação. A aplicação foi integrada a um site e a uma extensão de navegador. Nos testes com os enunciados do questionário, a cascata teve acerto conjunto próximo ao Sabiá isolado, com menor consumo de tokens de entrada nele e menor latência média. A avaliação é exploratória e tem limitações de referência e validação.

**Apresentadora:** Agora começa uma rodada de perguntas para praticar. Tente responder em voz alta antes de ouvir a resposta. Primeira pergunta: por que separar relevância de polaridade?

*Pausa de 6 segundos para responder.*

**Explicador:** Porque um trecho pode tratar do tema de um eixo sem expressar predominância de um polo. Separar as duas decisões permite distinguir ausência de conteúdo, conteúdo sem predominância e posição direcional. Também ajuda a evitar que um tema mencionado seja transformado automaticamente em uma posição ideológica.

**Apresentadora:** Segunda pergunta: por que usar o Sabiá somente em parte das decisões?

*Pausa de 5.5 segundos para responder.*

**Explicador:** Para reservar a análise adicional aos eixos cuja decisão inicial não atende aos critérios de aceitação. No experimento, isso reduziu chamadas e, principalmente, o volume de tokens de entrada no Sabiá. O encaminhamento seletivo é o mecanismo central da arquitetura híbrida.

**Apresentadora:** Terceira pergunta: o que significa um eixo sem pontuação? É uma posição neutra?

*Pausa de 5.5 segundos para responder.*

**Explicador:** Um eixo sem pontuação significa que não houve contribuição válida para calcular aquele índice. Pode ter faltado relevância temática ou uma decisão válida. A posição central é diferente: ela vem de um trecho relevante sem predominância e contribui com cinquenta pontos. Ausência de índice não deve ser apresentada como neutralidade.

**Apresentadora:** Quarta pergunta: o questionário validou a intensidade das classificações?

*Pausa de 5.5 segundos para responder.*

**Explicador:** Não. Os efeitos do questionário forneceram referência para relevância e direção. O sinal não estabeleceu uma correspondência validada com os nove níveis de intensidade. Por isso, essa dimensão exige uma avaliação adicional com critérios e anotações independentes.

**Apresentadora:** Quinta pergunta: qual é o principal resultado e qual é o seu limite?

*Pausa de 6.5 segundos para responder.*

**Explicador:** A cascata alcançou setenta e oito vírgula noventa e três por cento de acerto conjunto, contra oitenta vírgula trinta e seis por cento do Sabiá isolado, e reduziu em setenta e seis vírgula quarenta e oito por cento os tokens de entrada nesse modelo. O resultado indica uma troca promissora entre qualidade e eficiência naquele experimento. O limite é que a avaliação foi restrita e não validou a intensidade nem a acurácia dos documentos políticos sem referência humana.

**Explicador:** Para terminar, recupere cinco ideias. Quatro eixos para representar posições. Duas perguntas por eixo: relevância e polaridade. Três critérios de aceitação: relevância, direção e intensidade. Revisão individual por eixo com o Sabiá. E uma conclusão com os dois lados do resultado: eficiência observada e limitações da qualidade medida. Se você consegue explicar essas cinco ideias, apresentar os números centrais e reconhecer o que ainda precisa ser validado, já tem uma boa estrutura para revisar e discutir o trabalho. Fim do podcast.
