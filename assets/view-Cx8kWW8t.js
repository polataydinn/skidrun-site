import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import{h as t}from"./day-CyfNZ-C-.js";import{c as n,d as r,f as i,h as a,l as o,m as s,p as c,r as l,s as u,t as d,u as f}from"./view-D6g1L0Js.js";var p=e({articleText:()=>v,footLinks:()=>x,guideHTML:()=>D,inline:()=>g,shotSrc:()=>h,viewFromPath:()=>O,viewPath:()=>y}),m={hero:{sizes:[960,1600,2400],w:2400,h:1350},hud:{sizes:[800,1600],w:1600,h:900},fig:{sizes:[800,1600],w:1600,h:900},"plate-a":{sizes:[800,1600],w:1600,h:900},"plate-b":{sizes:[800,1600],w:1600,h:900},"plate-c":{sizes:[800,1600],w:1600,h:900}},h=e=>`/home-img/${e}-1600.webp`;function g(e){return d(e).replace(/\[([^\]]+)\]\(((?:\/|mailto:|https:\/\/)[^)\s]*)\)/g,(e,t,n)=>`<a href="${n}"${n.startsWith(`https://`)?` rel="noopener"`:``}>${t}</a>`).replace(/`([^`]+)`/g,`<kbd>$1</kbd>`).replace(/\*\*([^*]+)\*\*/g,`<strong>$1</strong>`)}function _(e){if(typeof e==`string`)return`<p>${g(e)}</p>`;if(`ul`in e)return`<ul>${e.ul.map(e=>`<li>${g(e)}</li>`).join(``)}</ul>`;if(`ol`in e)return`<ol>${e.ol.map(e=>`<li>${g(e)}</li>`).join(``)}</ol>`;if(`h3`in e)return`<h3>${g(e.h3)}</h3>`;if(`note`in e)return`<p class="g-note">${g(e.note)}</p>`;if(`table`in e){let[t,...n]=e.table;return`<div class="g-table"><table><thead><tr>${t.map(e=>`<th scope="col">${g(e)}</th>`).join(``)}</tr></thead><tbody>${n.map(e=>`<tr>${e.map(e=>`<td>${g(e)}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`}if(`shot`in e){let t=m[e.shot],n=t.sizes.map(t=>`/home-img/${e.shot}-${t}.webp ${t}w`).join(`, `);return`<figure class="g-shot"><img src="${h(e.shot)}" srcset="${n}" sizes="(min-width: 860px) 760px, 100vw" width="${t.w}" height="${t.h}" alt="${d(e.alt)}" loading="lazy" decoding="async"><figcaption>${g(e.cap)}</figcaption></figure>`}return`<figure class="g-maps"><ul>${e.maps.map(e=>`<li><img src="/home-img/maps/${d(e.id)}.webp" width="256" height="256" alt="" loading="lazy" decoding="async"><span>${d(e.name)}</span></li>`).join(``)}</ul><figcaption>${g(e.cap)}</figcaption></figure>`}function v(e){let t=[e.title,e.lead];for(let n of e.sections){t.push(n.h);for(let e of n.body)typeof e==`string`?t.push(e):`ul`in e?t.push(...e.ul):`ol`in e?t.push(...e.ol):`h3`in e?t.push(e.h3):`note`in e?t.push(e.note):`table`in e?t.push(...e.table.flat()):(`shot`in e,t.push(e.cap))}for(let[n,r]of e.faq??[])t.push(n,r);return t.join(` `)}function y(e,t){return t.kind===`index`?r(e):t.kind===`article`?r(e,t.slug):i(e,t.page)}function b(e,a){let o=n.map(e=>({code:e.code,name:e.name,href:y(e.code,a),hreflang:e.code})),c=n.find(t=>t.code===e.code),u=e=>e?` aria-current="page"`:``;return`
<a class="skip" href="#main">${d(e.skip)}</a>
<header class="mast">
  <a class="mast-logo" href="${s[e.code].path}" aria-label="SKIDRUN" dir="ltr">${t({idPrefix:`lgm`})}</a>
  <nav aria-label="${d(e.navLabel)}"><ul>
    <li><a href="${r(e.code)}"${u(a.kind!==`site`)}>${d(e.guide)}</a></li>
    <li><a href="${i(e.code,`about`)}"${u(a.kind===`site`&&a.page===`about`)}>${d(e.about)}</a></li>
    <li><a href="${i(e.code,`contact`)}"${u(a.kind===`site`&&a.page===`contact`)}>${d(e.contact)}</a></li>
  </ul></nav>
  ${l(`lang-top`,e.langName,c,o)}
  <a class="mast-play" href="/">${d(e.play)}</a>
</header>`}function x(e,t,n=``){let o=(e,t)=>`<a${n?` class="${n}"`:``} href="${e}">${d(t)}</a>`;return[o(a[e].privacy,t.privacy),o(a[e].terms,t.terms),o(r(e),t.guide),o(i(e,`about`),t.about),o(i(e,`contact`),t.contact)].join(` · `)}function S(e,r,i){let a=n.map(e=>({code:e.code,name:e.name,href:y(e.code,r),hreflang:e.code})),o=n.find(t=>t.code===e.code),s=d(e.foot.made).replace(c,`<a href="mailto:${c}">${c}</a>`);return`
<section class="g-band ink" aria-labelledby="band-h">
  <div class="wrap g-band-in">
    <div><h2 id="band-h">${d(e.band.title)}</h2><p class="lede">${d(e.band.text)}</p></div>
    <a class="btn btn-go" href="/"><span>${d(e.band.cta)}</span></a>
  </div>
</section>
<footer class="foot">
  <div class="wrap foot-grid">
    <a class="foot-logo" dir="ltr" href="/" aria-label="${d(e.play)}">${t({idPrefix:`lgf`})}</a>
    <p class="made">${s}<br><span>${x(e.code,e)}</span></p>
    <div class="foot-act"><a class="btn-line light" href="/">${d(e.play)}<i aria-hidden="true"></i></a>${l(`lang-foot`,e.langName,o,a,!0)}</div>
    <p class="copy-y num">© ${i} SKIDRUN · skid.run</p>
  </div>
</footer>`}function C(e,t){let n=[{name:`SKIDRUN`,href:s[e.code].path},...t];return`<nav class="g-crumbs" aria-label="${d(e.crumbLabel)}"><ol>${n.map(e=>`<li>${e.href?`<a href="${e.href}">${d(e.name)}</a>`:`<span aria-current="page">${d(e.name)}</span>`}</li>`).join(``)}</ol></nav>`}var w=(e,t)=>`<li><a href="${r(e,t.slug)}"><span class="g-card-t">${d(t.title)}</span><span class="g-card-d">${d(t.metaDesc)}</span></a></li>`;function T(e,t,n,r){let i=t.sections,a=i.length>=3?`<nav class="legal-toc" aria-label="${d(e.contents)}"><p class="kicker">${d(e.contents)}</p><ol>${i.map((e,t)=>`<li><a href="#s${t+1}">${d(e.h)}</a></li>`).join(``)}</ol></nav>`:``,o=t.faq?`<section class="legal-sec g-faq" id="questions"><dl class="faq-list">${t.faq.map(([e,t])=>`<div class="faq-item"><dt>${d(e)}</dt><dd>${d(t)}</dd></div>`).join(``)}</dl></section>`:``,s=t.related.map(e=>n.articles[e]).filter(Boolean);return`
<main id="main" class="legal paper guide">
  <article class="wrap legal-in">
    ${C(e,r)}
    <header class="legal-head">
      <h1>${d(t.title)}</h1>
      <p class="legal-lead">${g(t.lead)}</p>
      <p class="legal-date num"><span>${d(e.updated)}</span> <time datetime="${f}">${f}</time></p>
      <p class="g-play"><a class="btn btn-go" href="/"><span>${d(e.play)}</span></a></p>
    </header>
    ${a}
    ${o}
    ${i.map((e,t)=>`<section class="legal-sec" id="s${t+1}" aria-labelledby="h${t+1}">
      <h2 id="h${t+1}"><span class="secno num">${String(t+1).padStart(2,`0`)}</span>${d(e.h)}</h2>
      ${e.body.map(_).join(``)}
    </section>`).join(``)}
    ${s.length?`<aside class="g-related" aria-labelledby="rel-h"><h2 id="rel-h">${d(e.related)}</h2><ul class="g-cards">${s.map(t=>w(e.code,t)).join(``)}</ul></aside>`:``}
  </article>
</main>`}function E(e,t){return`
<main id="main" class="legal paper guide">
  <div class="wrap legal-in g-index">
    ${C(e,[{name:e.guide}])}
    <header class="legal-head">
      <h1>${d(e.index.title)}</h1>
      <p class="legal-lead">${d(e.index.lead)}</p>
      ${e.index.intro.map(e=>`<p>${g(e)}</p>`).join(``)}
      <p class="g-play"><a class="btn btn-go" href="/"><span>${d(e.play)}</span></a></p>
    </header>
    ${e.index.groups.map((n,r)=>`<section class="legal-sec" aria-labelledby="g${r+1}">
      <h2 id="g${r+1}"><span class="secno num">${String(r+1).padStart(2,`0`)}</span>${d(n.h)}</h2>
      <ul class="g-cards">${n.slugs.map(e=>t.articles[e]).filter(Boolean).map(t=>w(e.code,t)).join(``)}</ul>
    </section>`).join(``)}
    <section class="legal-sec" aria-labelledby="g-more">
      <h2 id="g-more"><span class="secno num">${String(e.index.groups.length+1).padStart(2,`0`)}</span>SKIDRUN</h2>
      <ul class="g-cards">${[`about`,`contact`].map(n=>`<li><a href="${i(e.code,n)}"><span class="g-card-t">${d(t.site[n].title)}</span><span class="g-card-d">${d(t.site[n].metaDesc)}</span></a></li>`).join(``)}</ul>
    </section>
  </div>
</main>`}function D(e,t,n,i){let a=u[e],o;return o=t.kind===`index`?E(a,n):t.kind===`article`?T(a,n.articles[t.slug],n,[{name:a.guide,href:r(e)},{name:n.articles[t.slug].title}]):T(a,n.site[t.page],n,[{name:n.site[t.page].title}]),b(a,t)+o+S(a,t,i)}function O(e){let t=e.replace(/\.html$/,``).split(`/`).filter(Boolean),n=t[0]===`tr`?`tr`:`en`;return n===`tr`&&t.shift(),t[0]===`about`||t[0]===`contact`?{code:n,v:{kind:`site`,page:t[0]}}:t[0]===`guide`&&t[1]&&o.includes(t[1])?{code:n,v:{kind:`article`,slug:t[1]}}:{code:n,v:{kind:`index`}}}export{p as n,x as t};