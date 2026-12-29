// Gera as faixas do README (assets/*.svg) com um fundo continuo.
// Uso: node scripts/build.mjs   (textos ficam aqui; animacoes em scripts/src)
import fs from 'fs'
import os from 'os'
import {execFileSync} from 'child_process'
import {fileURLToPath,pathToFileURL} from 'url'
const D=fileURLToPath(new URL('.',import.meta.url)),OUT=D+'../assets/',W=1200
const src=n=>{const s=fs.readFileSync(`${D}src/${n}.svg`,'utf8');return{h:+s.match(/viewBox="0 0 1200 (\d+)"/)[1],css:s.match(/<style>(.*?)<\/style>/s)[1],body:s.slice(s.indexOf('</style>')+8,s.lastIndexOf('</svg>')).replace(/<rect width="1200" height="\d+" rx="18" fill="#10241c"\/>/,''),alt:s.match(/aria-label="([^"]*)"/)[1]}}
const FONT='text{font-family:"Segoe UI",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;fill:#eef5ef}.m{fill:#b9d0c4}'
const CALM='@media (prefers-reduced-motion:reduce){*{animation:none!important}}'
const head=(y,t)=>`<text x="60" y="${y}" font-size="46" font-weight="700" letter-spacing="-.8">${t}</text>`
const lines=(y,a,st=42)=>a.map((t,i)=>`<text class="m" x="60" y="${y+i*st}" font-size="30">${t}</text>`).join('')
const tags=(y,a)=>`<text x="60" y="${y}" font-size="26" font-weight="600" style="fill:#8fdcb4">${a.join('  ·  ')}</text>`
const arrow='@keyframes g{0%,55%,100%{transform:none}65%{transform:translateX(6px)}75%{transform:none}}.g{animation:g 4s ease-in-out infinite}'
const btn=(x,w,t)=>`<rect x="${x}" y="10" width="${w}" height="70" rx="13" fill="#f2c14e"/><text x="${x+30}" y="55" font-size="28" font-weight="600" style="fill:#10241c">${t}</text><path class="g" d="M${x+w-56} 45h24m-9-9 9 9-9 9" fill="none" stroke="#10241c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`

// ---- tecnologias ----
const TEC=[['Backend',[['Java','openjdk','#f89820'],['Spring Boot','springboot','#7ed957'],['Node.js','nodedotjs','#7cc46b'],['Fastify','fastify','#fff'],['PHP','php','#a5a9e0'],['Python','python','#6db3f2'],['Flask','flask','#6fd3ea']]],
['Frontend',[['React','react','#61dafb'],['TypeScript','typescript','#5a9fe6'],['Tailwind CSS','tailwindcss','#38c8e8'],['Vite','vite','#a5abff'],['HTML5','html5','#ff7a50'],['CSS','css','#b48ae0']]],
['Banco de dados',[['PostgreSQL','postgresql','#8aa8f5'],['MySQL','mysql','#74b3d8'],['MariaDB','mariadb','#7fb6c9'],['Supabase','supabase','#3fcf8e'],['Prisma','prisma','#c3d0e0'],['Flyway','flyway','#ff6b66']]],
['Testes e infraestrutura',[['JUnit 5','junit5','#5fd39b'],['Postman','postman','#ff8a5f'],['Docker','docker','#5cb0f5'],['GitHub Actions','githubactions','#7db4ff'],['Git','git','#ff7657']]]]
let ty=130,tb=head(74,'Tecnologias que uso')
for(const [g,items] of TEC){
  tb+=`<text class="m" x="60" y="${ty+18}" font-size="28" font-weight="600">${g}</text>`; ty+=42; let x=60
  for(const [n,ic,c] of items){const w=Math.round(76+n.length*15.5); if(x+w>1140){x=60;ty+=72}
    const p=fs.readFileSync(`${D}icons/${ic}.svg`,'utf8').match(/ d="([^"]+)"/)[1]
    tb+=`<rect x="${x}" y="${ty}" width="${w}" height="58" rx="12" fill="#183429" stroke="#35604d" stroke-width="2"/><path transform="translate(${x+17} ${ty+16}) scale(1.09)" fill="${c}" d="${p}"/><text x="${x+54}" y="${ty+38}" font-size="26" font-weight="600">${n}</text>`; x+=w+14}
  ty+=94}

// ---- faixas ----
const hero=src('hero'),est=src('estoque'),moa=src('moabet')
const pr=[['Pergunto antes de programar.','Prefiro entender a regra de negócio a adivinhar.'],['Cuido de ponta a ponta.','Banco, API, tela e documentação.'],['Testo os casos chatos.','Data errada, telefone fora do padrão, nome com símbolo.'],['Entrego em partes pequenas.','Commits claros e revisão por pull request.']]
const etapas=['Entender','Desenhar','Programar','Testar','Entregar']
let tc='@keyframes ln{0%,5%{stroke-dashoffset:1}70%,100%{stroke-dashoffset:0}}.ln{animation:ln 9s linear infinite}',tr=head(74,'No trabalho')+lines(126,['Em equipe, desenvolvo e mantenho sistemas web e integrações,','do banco de dados à tela. O código é privado.'])+'<path d="M150 250h900" stroke="#2c5241" stroke-width="6"/><path class="ln" d="M150 250h900" stroke="#5fc08e" stroke-width="6" pathLength="1" stroke-dasharray="1"/>'
etapas.forEach((t,i)=>{const x=150+i*225,p=Math.round(5+65*i/4),c=i===4?'#f2c14e':'#5fc08e'
  tc+=`@keyframes s${i}{0%,${p}%{fill:#183429;stroke:#2c5241}${p+3}%,100%{fill:${c};stroke:${c}}}#s${i}{animation:s${i} 9s infinite}@keyframes c${i}{0%,${p}%{opacity:0}${p+3}%,100%{opacity:1}}#c${i}{animation:c${i} 9s infinite}`
  tr+=`<circle id="s${i}" cx="${x}" cy="250" r="28" fill="${c}" stroke="${c}" stroke-width="4"/><path id="c${i}" d="M${x-11} 251l8 8 15-17" fill="none" stroke="#10241c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="${x}" y="322" font-size="28" font-weight="600" text-anchor="middle">${t}</text>`})
pr.forEach(([a,b],i)=>tr+=`<text x="60" y="${402+i*84}" font-size="30" font-weight="700">${a}</text><text class="m" x="60" y="${438+i*84}" font-size="28">${b}</text>`)
const shot=`<clipPath id="cs"><rect x="60" y="10" width="1080" height="675" rx="14"/></clipPath><image href="data:image/png;base64,${fs.readFileSync(D+'src/cliniva.png').toString('base64')}" x="60" y="10" width="1080" height="675" clip-path="url(#cs)"/><rect x="60" y="10" width="1080" height="675" rx="14" fill="none" stroke="#35604d" stroke-width="2"/>`
// [arquivo, altura, conteudo, css, descricao, x inicial, largura]
const S=[
 ['hero',hero.h,hero.body,hero.css],
 ['link-linkedin',90,btn(60,240,'LinkedIn'),arrow,'LinkedIn',0,320],
 ['link-email',90,btn(320,200,'E-mail'),arrow,'E-mail',320,880],
 ['intro',150,lines(74,['Construo sistemas de gestão para pequenos negócios e as integrações','entre eles. Entendo a regra de negócio antes de escrever código.'])],
 ['cliniva-texto',270,head(74,'Cliniva')+lines(126,['Sistema de gestão para clínicas de estética: agenda, clientes, caixa e','estoque. É um produto real em desenvolvimento, com código privado.'])+tags(222,['Java','Spring Boot','PostgreSQL','React','TypeScript'])],
 ['cliniva',735,shot],
 ['jalecos-texto',250,head(74,'Gestão para loja de jalecos')+lines(126,['Substitui a planilha de produtos, estoque e vendas de uma loja real, e','está instalado no computador dela. O código é privado.'])+tags(222,['Java','Spring Boot','PostgreSQL','React','Docker'])],
 ['estoque',est.h,est.body,est.css],
 ['moabet-texto',250,head(74,'MoaBet API')+lines(126,['API REST que simula uma casa de apostas, feita para estudar segurança','e arquitetura em camadas. O código é aberto.'])+tags(222,['Java','Spring Security','MySQL','Docker'])],
 ['moabet',moa.h,moa.body,moa.css],
 ['trabalho',740,tr,tc],
 ['tecnologias',ty+6,tb]]
let H=0; for(const s of S){s.y=H; if(s[0]!=='link-linkedin')H+=s[1]}
const glow=[]; for(let i=0,y=0;y<H+400;i++,y+=620)glow.push([i%2?1200:0,y,i%2?'gb':'ga'])
export const defs='<radialGradient id="ga"><stop offset="0" stop-color="#2f7a57" stop-opacity=".6"/><stop offset="1" stop-color="#2f7a57" stop-opacity="0"/></radialGradient><radialGradient id="gb"><stop offset="0" stop-color="#1d6a6a" stop-opacity=".6"/><stop offset="1" stop-color="#1d6a6a" stop-opacity="0"/></radialGradient><pattern id="gd" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.3" fill="#a9c4b5" fill-opacity=".17"/></pattern>'
const esc=t=>t.replace(/&/g,'&amp;')
for(const s of S){const [n,h,body,css='',alt='',x0=0,w=W]=s,y=s.y
  const first=y===0,last=y+h===H,clip=first||last
  const g=glow.filter(([,gy])=>gy+760>y&&gy-760<y+h).map(([gx,gy,id])=>`<circle cx="${gx}" cy="${gy}" r="760" fill="url(#${id})"/>`).join('')
  const back=`<rect x="0" y="${y}" width="${W}" height="${h}" fill="#10241c"/>${g}<rect x="0" y="${y}" width="${W}" height="${h}" fill="url(#gd)"/>`
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y} ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="none"${alt?` role="img" aria-label="${esc(alt)}"`:''}><style>${css.includes('text{')?css:FONT+css+CALM}</style><defs>${defs}${clip?`<clipPath id="cp"><rect x="0" y="${first?0:y-40}" width="${W}" height="${h+40}" rx="22"/></clipPath>`:''}</defs><g${clip?' clip-path="url(#cp)"':''}>${back}</g><g transform="translate(0 ${y})">${body}</g></svg>`
  fs.writeFileSync(OUT+n+'.svg',svg)}
// O print do Cliniva vira PNG 2x: imagem embutida em SVG pode ser barrada no GitHub.
const edge='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',tmp=fs.mkdtempSync(os.tmpdir()+'/readme-')
fs.writeFileSync(tmp+'/c.html',`<body style="margin:0;overflow:hidden"><img style="display:block" src="${pathToFileURL(OUT+'cliniva.svg')}">`)
execFileSync(edge,['--headless=new','--disable-gpu','--hide-scrollbars','--user-data-dir='+tmp+'/p','--force-device-scale-factor=2','--window-size=1200,735','--virtual-time-budget=3000','--screenshot='+fileURLToPath(new URL('../assets/cliniva.png',import.meta.url)),pathToFileURL(tmp+'/c.html').href],{stdio:'ignore'})
fs.rmSync(OUT+'cliniva.svg')
console.log('altura total',H)
