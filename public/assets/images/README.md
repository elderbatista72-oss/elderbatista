# Pasta de Assets Multimídia

Esta pasta contém imagens organizadas por nome de arquivo.

## Estrutura de Nomenclatura

Formato: `{LETRA}_{nome}.{extensão}`
- **LETRA**: A-Z (maiúscula) - corresponde à letra inicial
- **nome**: Nome do objeto/palavra em minúsculo (sem acentos)
- **extensão**: .png, .jpg, .svg, .webp

## Exemplos

```
assets/images/
├── A_abelha.png
├── A_aviao.jpg
├── I_igreja.svg
├── Z_zebra.png
└── ...
```

## Como Adicionar Imagens

1. Adicione a imagem nesta pasta
2. Use o formato `LETRA_nome.extensao`
3. O código automaticamente relaciona a imagem com o item no `assets_map.json`

## Pasta Antiga (deprecated)

As pastas `public/images/{A-Z}/` ainda existem mas serão descontinuadas.
Use apenas `assets/images/` para novas imagens.
