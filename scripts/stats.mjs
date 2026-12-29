// Atualiza assets/stats.svg com os numeros do GitHub. Requer o gh autenticado.
// Uso: node scripts/stats.mjs
import fs from 'fs'
import {execFileSync} from 'child_process'
import {fileURLToPath} from 'url'
const FORA=['paulaum-dots'] // temas e configuracoes distorcem a conta
const q='{viewer{createdAt pullRequests{totalCount} contributionsCollection{contributionCalendar{totalContributions}} repositories(first:100,ownerAffiliations:OWNER,isFork:false){totalCount nodes{name languages(first:20){edges{size node{name}}}}}}}'
const v=JSON.parse(execFileSync('gh',['api','graphql','-f','query='+q],{encoding:'utf8'})).data.viewer
const t={}; for(const r of v.repositories.nodes)if(!FORA.includes(r.name))for(const e of r.languages.edges)t[e.node.name]=(t[e.node.name]||0)+e.size
const all=Object.values(t).reduce((a,b)=>a+b,0),top=Object.entries(t).sort((a,b)=>b[1]-a[1]).slice(0,6)
const L=[...top,['Outras',all-top.reduce((a,[,n])=>a+n,0)]].map(([n,s])=>[n,100*s/all])
const C=['#f2c14e','#5fc08e','#61bdf2','#ff8f7a','#b9a0f0','#6fd3d0','#7d968a'],nf=n=>n.toLocaleString('pt-BR'),pf=n=>n.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+'%'
const cards=[[nf(v.contributionsCollection.contributionCalendar.totalContributions),'contribuições em 1 ano'],[nf(v.pullRequests.totalCount),'pull requests'],[nf(v.repositories.totalCount),'repositórios próprios'],[v.createdAt.slice(0,4),'no GitHub desde']]
let b=''; cards.forEach(([n,l],i)=>{const x=60+i*275;b+=`<rect x="${x}" y="110" width="255" height="130" rx="14" fill="#183429" stroke="#35604d" stroke-width="2"/><text x="${x+20}" y="172" font-size="46" font-weight="700">${n}</text><text class="m" x="${x+20}" y="214" font-size="20">${l}</text>`})
let x=60; b+='<clipPath id="b"><rect x="60" y="330" width="1080" height="30" rx="15"/></clipPath><g clip-path="url(#b)"><g class="gr">'
L.forEach(([,p],i)=>{const w=1080*p/100;b+=`<rect x="${x.toFixed(1)}" y="330" width="${(w+.5).toFixed(1)}" height="30" fill="${C[i]}"/>`;x+=w}); b+='</g></g>'
L.forEach(([n,p],i)=>{const cx=60+(i%4)*275,cy=412+Math.floor(i/4)*54;b+=`<circle cx="${cx+10}" cy="${cy-9}" r="10" fill="${C[i]}"/><text x="${cx+32}" y="${cy}" font-size="25" font-weight="600">${n} <tspan class="m" font-weight="400">${pf(p)}</tspan></text>`})
const alt=`Números no GitHub: ${cards.map(([n,l])=>l+' '+n).join(', ')}. Linguagens: ${L.map(([n,p])=>n+' '+pf(p)).join(', ')}.`
const {svgDefs}={svgDefs:'<radialGradient id="ga"><stop offset="0" stop-color="#2f7a57" stop-opacity=".6"/><stop offset="1" stop-color="#2f7a57" stop-opacity="0"/></radialGradient><pattern id="gd" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.3" fill="#a9c4b5" fill-opacity=".17"/></pattern>'}
fs.writeFileSync(fileURLToPath(new URL('../assets/stats.svg',import.meta.url)),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 560" width="1200" height="560" role="img" aria-label="${alt}"><style>text{font-family:"Segoe UI",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;fill:#eef5ef}.m{fill:#b9d0c4}@keyframes gr{from{transform:scaleX(0)}to{transform:none}}.gr{transform-origin:60px 0;animation:gr 1.4s cubic-bezier(.3,0,.1,1) both}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><defs>${svgDefs}<clipPath id="cp"><rect width="1200" height="560" rx="22"/></clipPath></defs><g clip-path="url(#cp)"><rect width="1200" height="560" fill="#10241c"/><circle r="760" fill="url(#ga)"/><rect width="1200" height="560" fill="url(#gd)"/></g><text x="60" y="72" font-size="40" font-weight="700">Meus números no GitHub</text><text x="60" y="300" font-size="28" font-weight="600">Linguagens mais usadas</text>${b}<text class="m" x="60" y="524" font-size="21">Inclui repositórios privados, sem os de configuração pessoal. Atualizado em ${new Date().toLocaleDateString('pt-BR')}.</text></svg>`)
console.log(alt)
