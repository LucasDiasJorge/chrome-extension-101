# chrome-extension-101

Como criar uma extensão simples para o Chrome

Ao clicar no ícone da extensão, abre um popup com "Hello, World!". Digite seu
nome e clique em **Cumprimentar** para mudar a mensagem.

## Como instalar

Não há nada para compilar: o Chrome carrega a pasta diretamente.

1. Baixe ou clone este repositório.
2. Abra `chrome://extensions` no Chrome.
3. Ative o **Modo do desenvolvedor** (canto superior direito).
4. Clique em **Carregar sem compactação** e selecione a pasta do projeto.
5. Clique no ícone de quebra-cabeça na barra do Chrome e depois em **Hello World**.

## Os arquivos

| Arquivo | Para que serve |
| --- | --- |
| `manifest.json` | Obrigatório. Diz ao Chrome o nome, a versão e o que a extensão faz. |
| `popup.html` | A página que aparece ao clicar no ícone. |
| `popup.css` | O visual do popup. |
| `popup.js` | O comportamento do popup. |

No `manifest.json`:

- `manifest_version`: versão do formato do manifest. Use sempre `3`, a atual.
- `name` e `version`: obrigatórios em toda extensão.
- `action`: configura o ícone na barra. `default_popup` é a página que ele abre.

## Experimente

1. Troque o texto do `<h1>` em `popup.html`, feche e abra o popup: a mudança já aparece.
2. Troque o `name` em `manifest.json`: desta vez, clique no botão de recarregar (↻)
   da extensão em `chrome://extensions`.
3. Clique com o botão direito no popup, escolha **Inspecionar** e veja no Console
   a mensagem do `console.log`.

Note que o nome digitado some quando o popup fecha, pois a página é destruída.
Um bom próximo passo é guardá-lo com
[`chrome.storage`](https://developer.chrome.com/docs/extensions/reference/api/storage).
