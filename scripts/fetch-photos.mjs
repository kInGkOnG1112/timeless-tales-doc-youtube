// Usage: npm run photos -- <slug> [--force]
// Downloads the public-domain / CC0 images listed in stories/<slug>/photos.json from Wikimedia Commons,
// refuses anything with another licence, and writes historical-photos/CREDITS.md (source, author, licence).
// photos.json: [{"title": "File:<exact Commons file name>", "out": "name.jpg", "what": "one-line description"}]
// Add "allowAttribution": true to an entry to also accept CC BY / CC BY-SA. The image must then show its
// on-screen credit (author + licence), and the licence URL is written to CREDITS.md.
// Existing files are kept (only their metadata is re-read) unless --force.
import fs from 'node:fs';
import path from 'node:path';
import {story} from './lib.mjs';

const S = story(process.argv[2]);
const force = process.argv.includes('--force');
const PHOTOS = fs.existsSync(S.photos) ? JSON.parse(fs.readFileSync(S.photos, 'utf8')) : [];
if (!PHOTOS.length) {
  console.log(`No photos listed in ${path.relative(process.cwd(), S.photos)}; nothing to fetch.`);
  process.exit(0);
}
const UA = 'remotion-doc-asset-script/1.0';
const strip = (v) => (v?.value ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const dir = path.join(S.assets, 'historical-photos');
fs.mkdirSync(dir, {recursive: true});
const credits = ['# Historical image credits', ''];

for (const p of PHOTOS) {
  const api =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1800' +
    '&iiextmetadatafilter=LicenseShortName|LicenseUrl|Artist|DateTimeOriginal|Credit&titles=' +
    encodeURIComponent(p.title);
  const meta = await (await fetch(api, {headers: {'User-Agent': UA}})).json();
  const page = Object.values(meta.query?.pages ?? {})[0];
  if (!page?.imageinfo) throw new Error(`${p.title}: not found on Wikimedia Commons (check the exact file name)`);
  const info = page.imageinfo[0];
  const m = info.extmetadata;
  const license = strip(m.LicenseShortName);
  const free = /public domain|cc0|no restrictions/i.test(license);
  const attrib = p.allowAttribution === true && /^cc by(-sa)? \d/i.test(license);
  if (!free && !attrib)
    throw new Error(`${p.title}: licence is "${license}", not public domain / CC0${p.allowAttribution ? ' / CC BY / CC BY-SA' : ' (set "allowAttribution": true to accept CC BY / CC BY-SA with an on-screen credit)'}`);
  const file = path.join(dir, p.out);
  if (force || !fs.existsSync(file)) {
    // Commons will not upscale: thumburl equals the original when the file is narrower than 1800px.
    const img = await fetch(info.thumburl ?? info.url, {headers: {'User-Agent': UA}});
    if (!img.ok) throw new Error('Download failed ' + img.status + ' ' + p.title);
    fs.writeFileSync(file, Buffer.from(await img.arrayBuffer()));
    console.log('Saved', p.out, '-', license);
  } else console.log('Kept', p.out, '-', license);
  credits.push(
    `**${p.out}**: ${p.what}`,
    `- Source: ${info.descriptionurl}`,
    `- Author: ${strip(m.Artist) || 'unknown'}`,
    `- Credit: ${strip(m.Credit) || 'n/a'}`,
    `- Date: ${strip(m.DateTimeOriginal) || 'n/a'}`,
    `- License: ${license}${strip(m.LicenseUrl) ? ' (' + strip(m.LicenseUrl) + ')' : ''}`,
    ...(attrib ? ['- Attribution required: credited on screen wherever the image appears'] : []),
    '',
  );
}
credits.push(
  'These images are used unaltered except for crop, colour grade, masking and 2.5D camera animation.',
  'All other imagery in the video is original stylised vector illustration, not photography,',
  'and depicts dramatised scenes, not documented events.',
);
fs.writeFileSync(path.join(dir, 'CREDITS.md'), credits.join('\n') + '\n');
