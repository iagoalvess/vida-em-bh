# Vida em BH

A central dos projetos para Belo Horizonte: [Morar onde, uai?](https://morar-onde-uai.pages.dev), [Uai, cadê o busão?](https://cadeobusao.pages.dev) e [BH em Foco](https://bh-em-foco.pages.dev).

Publicado em https://vida-em-bh.pages.dev.

## Estrutura

Página estática, sem build nem dependências. Tudo está em `site/`:

- `index.html`: a página e os textos do menu.
- `estilo.css`: a primeira parte é igual à do Morar onde, uai?; o que é só da central está no fim.
- `tema.js`: aplica o tema claro ou escuro antes de a página aparecer.
- `central.js`: menu, tema, crédito das fotos e cápsula dos temas.

Para incluir um projeto: copiar uma `<section class="projeto">`, somar um link na cápsula e outro no menu.

## Ver e publicar

```bash
npx serve site
npx wrangler pages deploy site --project-name=vida-em-bh --branch=main
```

Cada push na `main` também publica sozinho (`.github/workflows/publicar.yml`), desde que o repositório tenha os segredos `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`.

Os projetos voltam para cá por dois links: "Parte do Vida em BH" no rodapé e "Outros projetos de BH" no menu. Se o endereço mudar, trocar nos três.

É Cloudflare Pages clássico: não converter em Worker.

## Fotos e fontes

Edifício Niemeyer e vista noturna: Pedro Vilela / Ministério do Turismo, domínio público. Ônibus do MOVE: [Felipe Fernandes Ladislau](https://commons.wikimedia.org/wiki/File:Move_Articulado_BHTRANS.jpg), recortada, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br). Fontes Inter e Source Serif 4, licença OFL (em `site/fontes/`).
