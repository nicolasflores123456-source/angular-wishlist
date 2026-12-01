import { writeFileSync, existsSync, mkdirSync } from 'node:fs';

const ruta = 'src/app/config/mapbox-token.ts';

if (existsSync(ruta)) {
  console.log('Configuración local de Mapbox encontrada.');
  process.exit(0);
}

const token = process.env.MAPBOX_ACCESS_TOKEN ?? '';

mkdirSync('src/app/config', { recursive: true });

writeFileSync(
  ruta,
  `export const MAPBOX_ACCESS_TOKEN = ${JSON.stringify(token)};\n`
);

console.log(
  token
    ? 'Token de Mapbox configurado desde el entorno.'
    : 'Mapbox configurado sin token para compilación.'
);
