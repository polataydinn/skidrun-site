import{r as e}from"./langmenu-B1eoCVOu.js";import{h as t}from"./day-CyfNZ-C-.js";import{d as n,h as r,m as i,p as a,r as o,s,t as c}from"./view-D6g1L0Js.js";import{t as l}from"./view-Cx8kWW8t.js";import{o as u,t as d}from"./preload-helper-CyxyHGGP.js";var f=`Porsuk Games`,p=()=>f,m=[{code:`en`,name:`English`},{code:`tr`,name:`Türkçe`}],h=e=>c(e.replace(/\{operator\}/g,p())).replace(/https:\/\/[^\s<]+[^\s<.,;:)]/g,e=>`<a href="${e}" rel="noopener">${e}</a>`).replace(a,`<a href="mailto:${a}">${a}</a>`),g=e=>typeof e==`string`?`<p>${h(e)}</p>`:`<ul>${e.ul.map(e=>`<li>${h(e)}</li>`).join(``)}</ul>`;function _(e,a,u){let d=e[a],f=a===`privacy`?`terms`:`privacy`,p=r[e.code],h=i[e.code].path,_=m.map(e=>({code:e.code,name:e.name,href:r[e.code][a],hreflang:e.code})),v=m.find(t=>t.code===e.code);return`
<a class="skip" href="#main">${c(e.skip)}</a>
<header class="mast">
  <a class="mast-logo" href="${h}" aria-label="SKIDRUN" dir="ltr">${t({idPrefix:`lgm`})}</a>
  <nav aria-label="${c(e.navLabel)}"><ul>
    <li><a href="${h}">${c(e.other.home)}</a></li>
    <li><a href="${p[f]}">${c(e.other[f])}</a></li>
    <li><a href="${n(e.code)}">${c(s[e.code].guide)}</a></li>
  </ul></nav>
  ${o(`lang-top`,e.langName,v,_)}
  <a class="mast-play" href="/">${c(e.play)}</a>
</header>
<main id="main" class="legal paper">
  <article class="wrap legal-in">
    <header class="legal-head">
      <h1>${c(d.title)}</h1>
      <p class="legal-lead">${c(d.lead)}</p>
      <p class="legal-date num"><span>${c(e.updated)}</span> <time datetime="${e.updatedOn}">${e.updatedOn}</time></p>
    </header>
    <nav class="legal-toc" aria-label="${c(e.contents)}">
      <p class="kicker">${c(e.contents)}</p>
      <ol>${d.sections.map((e,t)=>`<li><a href="#s${t+1}">${c(e.h)}</a></li>`).join(``)}</ol>
    </nav>
    ${d.sections.map((e,t)=>`<section class="legal-sec" id="s${t+1}" aria-labelledby="h${t+1}">
      <h2 id="h${t+1}"><span class="secno num">${String(t+1).padStart(2,`0`)}</span>${c(e.h)}</h2>
      ${e.body.map(g).join(``)}
    </section>`).join(``)}
  </article>
</main>
<footer class="foot">
  <div class="wrap foot-grid">
    <a class="foot-logo" dir="ltr" href="/" aria-label="${c(e.play)}">${t({idPrefix:`lgf`})}</a>
    <p class="made">${c(e.foot.made)}<br><span>${l(e.code,s[e.code])} · <a href="${h}">${c(e.other.home)}</a></span></p>
    <div class="foot-act"><a class="btn-line light" href="/">${c(e.play)}<i aria-hidden="true"></i></a>${o(`lang-foot`,e.langName,v,_,!0)}</div>
    <p class="copy-y num">© ${u} SKIDRUN · skid.run</p>
  </div>
</footer>`}u(`legal`);var v={en:()=>d(()=>import(`./en-BMtbBPq9.js`),[]),tr:()=>d(()=>import(`./tr-DAYPh-qy.js`),[])},y=document.body.dataset.page===`terms`?`terms`:`privacy`,b=(document.documentElement.dataset.pageLang??location.pathname.split(`/`)[1])===`tr`?`tr`:`en`;async function x(){if(b===`en`&&/^tr\b/i.test(new URLSearchParams(location.search).get(`lang`)??``)){location.replace(r.tr[y]+location.hash);return}let t=document.getElementById(`app`);if(t.dataset.pre!==b){let e=(await v[b]()).default;document.documentElement.lang=e.lang,t.innerHTML=_(e,y,String(new Date().getUTCFullYear()))}e()}x();