# Identidade visual do casamento

Abra `dist/index.html` em um navegador. O guia é estático e os arquivos necessários ficam em `dist`.

Para usar um servidor local, execute `python -m http.server 4173 --bind 127.0.0.1 --directory dist` na raiz do projeto e acesse `http://127.0.0.1:4173`.

Em **Nossa História**, o botão **Editar rascunho** permite preencher os três textos e guardá-los no navegador. Para incorporar a versão definitiva ao guia, edite o texto dos elementos com o atributo `data-story-text` em `dist/index.html`.

Os nomes, a data, as quatro cores e suas proporções de uso vêm dos materiais fornecidos. Fahkwang compõe os títulos e Instrument Sans, os textos de leitura. Os arquivos das fontes e suas licenças SIL OFL estão em `dist/assets/fontes`. Os tamanhos mínimos e a área de proteção são sugestões de aplicação.

## Imagens

- `dist/assets/convite.webp` e `dist/assets/guardanapo.webp` são versões otimizadas das referências fornecidas. Os recortes de folhagens e de textura são derivados dessas imagens.
- `dist/assets/recepcao.webp` e `dist/assets/mesa.webp` são cenas geradas com o ImageGen integrado ao Codex. A página aplica o monograma vetorial oficial e a tipografia como camadas sobre as superfícies em branco.
- A prancha de assinatura e o recorte de folhagem vêm da página 1 do PDF da identidade. As imagens do convite e do quadro de digitais usadas como exemplos vêm do guia de cores. A concha e o arco reaproveitam os traços vetoriais da assinatura principal.

### Prompts das cenas

**Recepção**

> Use case: product-mockup. Create ONE wide 3:2 photoreal editorial wedding branding scene, a close frontal view of a blank vertical warm white wedding welcome board (no frame) centered slightly to the right, against a softly lit setting of natural white linen, pale textured limestone and restrained eucalyptus leaves in one bottom corner. The entire front of the welcome board is visible, its edges straight and parallel to the edges of the image, the board facing the camera almost square-on for later typography overlay. At the left edge, an out-of-focus branch. Subtle moody daylight and tactile matte paper, an art-directed Brazilian wedding stationery campaign. Use a muted blue-grey, eucalyptus sage and off-white color story. All surfaces completely blank, absolutely no lettering, no drawing, no graphics, no watermark, no logos. Real photographic material and cinematic falloff, not 3D rendering. Landscape format.

**Mesa**

> Photorealistic editorial wedding styling for a digital brand book, single landscape 3:2 image. An intimate reception table in muted eucalyptus green and grey-blue, in soft window light, linen tablecloth, a simple ivory plate and a little upright entirely blank rectangular folded table number card aligned precisely front-on at the center (for later lettering), one sage eucalyptus stem, antique clear glass, a neatly wrapped small ivory paper gift alongside. Delicate tabletop styling, tactile natural materials and gentle shadows, composition with table number card approximately 25% of canvas width and enough blank space for the real artwork. No people, no words, no lettering or marks, no graphics, no logos, no watermark. Editorial luxury stationery photography with realistic restrained light.
