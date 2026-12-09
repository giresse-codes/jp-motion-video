import {continueRender, delayRender, staticFile} from 'remotion';

const FONTS: [string, string, string, string][] = [
  ['Playfair', 'fonts/Playfair-400.ttf', '400', 'normal'],
  ['Playfair', 'fonts/Playfair-400i.ttf', '400', 'italic'],
  ['Playfair', 'fonts/Playfair-700.ttf', '700', 'normal'],
  ['Playfair', 'fonts/Playfair-900.ttf', '900', 'normal'],
  ['Cormorant', 'fonts/Cormorant-500-normal.woff2', '500', 'normal'],
  ['Cormorant', 'fonts/Cormorant-500-italic.woff2', '500', 'italic'],
  ['Cormorant', 'fonts/Cormorant-600-normal.woff2', '600', 'normal'],
  ['Cormorant', 'fonts/Cormorant-700-normal.woff2', '700', 'normal'],
  ['Montserrat', 'fonts/Mont-300.ttf', '300', 'normal'],
  ['Montserrat', 'fonts/Mont-400.ttf', '400', 'normal'],
  ['Montserrat', 'fonts/Mont-500.ttf', '500', 'normal'],
];

let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const h = delayRender('fonts');
  Promise.all(
    FONTS.map(([family, file, weight, style]) =>
      new FontFace(family, `url(${staticFile(file)})`, {weight, style}).load().then((f) => {
        document.fonts.add(f);
      }),
    ),
  ).then(() => continueRender(h));
};
export const SERIF = 'Playfair, serif';
export const CORMORANT = 'Cormorant, serif';
export const SANS = 'Montserrat, sans-serif';
