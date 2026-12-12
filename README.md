# IWÁ — Sabedoria ancestral para transformar o presente

Aplicativo web estático de autoconhecimento inspirado nas filosofias africanas e nas tradições dos Orixás.

## Estrutura
- `index.html`: página, caminhos temáticos, leitura aprofundada e jornada interior.
- `style.css`: identidade visual responsiva.
- `script.js`: reflexão diária, filtros, páginas de conteúdo, favoritos, compartilhamento e anotações locais.

## Publicar no GitHub Pages
Envie os quatro arquivos para a raiz do repositório e habilite GitHub Pages em `main` / `/ (root)`.

## Linha editorial e responsabilidade
O IWÁ organiza conteúdos por temas humanos (caráter, equilíbrio, coragem, comunidade), sem apagar as origens. Conceitos tradicionais, narrativas sagradas e reflexões autorais são identificados separadamente.

- Não tratar tradições iorubás e Bantu como uma única tradição.
- Não usar Orixás como meros “arquétipos” ou equivalentes a virtudes.
- Não inventar itãs, provérbios ou citações tradicionais.
- Narrativas sagradas futuras devem indicar versão, fonte, comunidade/linhagem quando conhecida e contexto de transmissão.
- A Umbanda é diversa; não há uma única descrição que represente todos os terreiros.
- Conteúdos introdutórios não substituem ensinamentos de comunidades, sacerdotes, sacerdotisas e casas religiosas.

## Privacidade
Favoritos e anotações ficam no `localStorage` do navegador/dispositivo. Não há cadastro, sincronização ou backend nesta versão.

## Imagens
As imagens do aplicativo ficam na pasta `assets/`. Ao atualizar o GitHub Pages, envie também a pasta `assets` completa, mantendo os nomes e caminhos relativos.

## Atualização editorial — nações do Candomblé
Esta versão amplia o conteúdo com páginas introdutórias sobre Ketu/Queto, Angola, Jeje e outras expressões regionais (Ijexá, Efón, Nagô, Congo e Xambá). O conteúdo diferencia Orixás, Inquices/Minkisi e Voduns e ressalta que cada nação possui línguas, histórias e fundamentos próprios. O panorama não é um ranking estatístico de popularidade.

Referências de apoio para esta atualização:
- Yeda Pessoa de Castro, “Língua e nação de candomblé”, África (USP), n. 4, 1981. DOI: https://doi.org/10.11606/issn.2526-303X.v0i4p57-76
- “Obrigações e a construção de vínculos no candomblé”, Mana / SciELO.
- Lisa Earl Castillo, “The ‘Ketu Nation’ of Brazilian Candomblé in Historical Context”, History in Africa, 2021.
- Protocolo de Consulta: Povos e Comunidades Tradicionais de Matriz Africana, seção sobre Candomblé.
- Rota da Fé Afro-Indígena em Pernambuco, Universidade Católica de Pernambuco.


## Atualização v5 — Orixás

Esta versão amplia a seção de caminhos com verbetes introdutórios sobre Oxóssi, Iemanjá, Oxalá, Obaluaiê/Omolu, Xangô, Iansã/Oyá, Nanã, Ossaim, Oxumarê, Logunedé, Obá e Ewá. Os textos distinguem referências acadêmicas de reflexões autorais e alertam que narrativas e fundamentos variam entre casas e linhagens. As imagens atuais são reutilizadas como ilustrações editoriais, não como retratos canônicos dos Orixás.

Para publicar, substitua `index.html` e `script.js`, mantendo `style.css` e a pasta `assets` já publicada. Se preferir, envie o pacote completo e mantenha os caminhos da pasta `assets`.


## Atualização editorial v6 — essência e reflexão

Os verbetes dos Orixás foram revisados para que a página conduza da contextualização tradicional a uma reflexão ética e cotidiana. Cada texto separa: (1) contexto religioso introdutório, (2) reflexão autoral do IWÁ, e (3) pergunta para auto-observação. As reflexões não são apresentadas como itãs, fundamentos ou definições universais dos Orixás. A linguagem reforça que narrativas e práticas variam entre casas e linhagens.


## Atualização editorial — reflexões inspiradas nos Orixás

A seção dos Orixás foi revisada para deixar de funcionar como uma sequência de verbetes explicativos. Cada página é apresentada como uma reflexão autoral do IWÁ, inspirada em temas e narrativas associados a cada Orixá. O texto distingue inspiração contemporânea de fundamento religioso, evita reduzir Orixás a virtudes simples e preserva avisos sobre variações entre casas, linhagens e tradições.


## Atualização visual v8 — imagens próprias para as reflexões

A pasta `assets` agora inclui ilustrações editoriais individuais para Èṣù, Ogum, Oxóssi, Oxum, Iemanjá, Oxalá, Xangô, Iansã, Nanã, Obaluaiê/Omolu, Ossaim, Oxumarê, Logunedé, Obá, Ewá e Ancestralidade. As imagens foram criadas como uma série visual coesa e recortadas de uma prancha 4×4. São interpretações artísticas contemporâneas, não retratos oficiais, imagens litúrgicas ou representações autorizadas por comunidades religiosas.

Para publicar esta versão, envie a pasta `assets` inteira e substitua `index.html`. Mantenha `style.css` e `script.js` da versão v7. Preserve exatamente os nomes e caminhos dos arquivos.


## Atualização v9 — navegação por seções

O site agora organiza a experiência em áreas independentes: Início, Reflexão do dia, Biblioteca, Meu espaço e Favoritos. A biblioteca mantém filtros por tema e abre cada reflexão em uma leitura individual, evitando que todo o conteúdo fique exposto de uma vez. A navegação principal e os links internos alternam entre áreas; em dispositivos móveis, os filtros podem ser percorridos horizontalmente.


## Correção v9.1 — tela inicial e navegação

Correção de compatibilidade: a tela inicial agora permanece visível como fallback mesmo se o JavaScript demorar a carregar. A navegação entre seções foi simplificada e inicializada de forma defensiva. Se o navegador bloquear o script, o conteúdo inicial não fica em branco.


## Correção v9.2 — menu móvel

O menu agora possui inicialização independente dos demais scripts, atributos de acessibilidade, controle explícito de abertura/fechamento e regras CSS específicas para telas pequenas. Isso evita que uma falha em outro recurso impeça o botão do menu de responder.


## Correção v9.3 — controlador único do menu

Removido o segundo listener que duplicava o evento do botão. O menu passa a ter um único controlador de abertura/fechamento, atualiza `aria-expanded` e fecha ao selecionar um link.


## Correção v9.4 — erro de sintaxe no JavaScript

Corrigido um trecho residual de código do menu que deixava o `script.js` com sintaxe inválida. Esse erro impedia a execução do restante do arquivo, incluindo os eventos do botão. O arquivo foi validado com `node --check`.


## Validação final do JavaScript

Além de corrigir o controlador duplicado do menu, foi corrigido um separador ausente no objeto de conteúdos, que causava erro de sintaxe e impedia todo o `script.js` de executar. O arquivo passou na validação `node --check`.
