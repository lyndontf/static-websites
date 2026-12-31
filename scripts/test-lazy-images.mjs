// Tiny self-check for src/lib/lazy-images.ts (run: node scripts/test-lazy-images.mjs). Compiles the TS with the
// typescript package already in devDependencies.
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const src = readFileSync('src/lib/small-photo.ts', 'utf8') + readFileSync('src/lib/lazy-images.ts', 'utf8').replace(/^import .*small-photo.*$/m, '');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const mod = { exports: {} }; new Function('module', 'exports', js)(mod, mod.exports);
const { lazyLoadImages, smallerCardPhotos } = mod.exports;
const eq = (name, got, want) => { if (got !== want) { console.error('FAIL', name, '\n got ', got, '\n want', want); process.exitCode = 1; } else console.log('ok  ', name); };
eq('first stays eager and gets high priority', lazyLoadImages('<img src="a"><img src="b"><img src="c">'), '<img src="a" fetchpriority="high"><img src="b" loading="lazy" decoding="async"><img src="c" loading="lazy" decoding="async">');
eq('self-closing kept', lazyLoadImages('<img src="a"/><img src="b" />'), '<img src="a" fetchpriority="high" /><img src="b" loading="lazy" decoding="async" />');
eq('existing loading respected', lazyLoadImages('<img src="a" loading="eager"><img src="b" loading="lazy"><img src="c" loading="eager">'), '<img src="a" loading="eager"><img src="b" loading="lazy"><img src="c" loading="eager">');
eq('> inside alt does not end tag', lazyLoadImages('<img src="a"><img alt="a > b" src="c">'), '<img src="a" fetchpriority="high"><img alt="a > b" src="c" loading="lazy" decoding="async">');
eq('single quotes and bare values', lazyLoadImages("<img src='a'><img src=b width=10>"), "<img src='a' fetchpriority=\"high\"><img src=b width=10 loading=\"lazy\" decoding=\"async\">");
eq('other tags untouched', lazyLoadImages('<div class="x"><imgx></imgx></div><picture></picture>'), '<div class="x"><imgx></imgx></div><picture></picture>');
eq('eager=0 (all lazy)', lazyLoadImages('<img src="a">', 0), '<img src="a" loading="lazy" decoding="async">');
const set = lazyLoadImages('<img src="a"><img class="x" src="/images/klang-centre.jpg">');
eq('photo gets smaller copies and keeps src', /<img sizes="[^"]*" srcset="\/_next\/image\?url=%2Fimages%2Fklang-centre\.jpg&amp;w=384&amp;q=75 384w, .*" class="x" src="\/images\/klang-centre\.jpg" loading="lazy"/.test(set), true);
eq('logos keep one file', lazyLoadImages('<img src="/images/logos/a.png">'), '<img src="/images/logos/a.png" fetchpriority="high">');
eq('hidden banner is not downloaded, next picture is lazy', lazyLoadImages('<img class="glc-hero__bg" src="/images/h.jpeg"><img src="b">'), '<img class="glc-hero__bg" data-src="/images/h.jpeg"><img src="b" loading="lazy" decoding="async">');
eq('card photo gets a smaller copy', smallerCardPhotos(`<div style="background-image:url('/images/a.jpg')">`), `<div style="background-image:url('/_next/image?url=%2Fimages%2Fa.jpg&amp;w=828&amp;q=75')">`);
const cover = 'https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/object/public/marketing-videos/topics/a_thumb.png';
eq('video cover img gets smaller copies', lazyLoadImages(`<img src="${cover}">`).includes(`url=${encodeURIComponent(cover)}&amp;w=384`), true);
eq('video poster gets a smaller copy', smallerCardPhotos(`<video src="a.mp4" poster="${cover}" muted>`), `<video src="a.mp4" poster="/_next/image?url=${encodeURIComponent(cover)}&amp;w=828&amp;q=75" muted>`);
eq('other hosts untouched', lazyLoadImages('<img src="https://x.com/images/a.png">'), '<img src="https://x.com/images/a.png" fetchpriority="high">');
