# site-hablas

Site estático legado do projeto Hablas/itawk.

## Estrutura

```
index.html               # redireciona para technet/index.html
technet/
  index.html             # página principal
assets/
  css/                   # folhas de estilo
  fonts/                 # fontes
  img/                   # imagens
  js/                    # scripts
```

## Comportamento

O `index.html` raiz redireciona imediatamente (via `meta refresh` e `window.location.replace`) para `technet/index.html`.

## Observações

- Site estático sem build — servir qualquer arquivo HTML diretamente no navegador funciona
- Sem dependências de Node.js
- O repositório `hablas-site` contém a versão React mais recente deste projeto
