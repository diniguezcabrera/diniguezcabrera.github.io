{
const LI = 'linkedin.com/in/daniel-iniguez-cabrera';
const texts = (() => {
    const chip = (label, hot, wire) => ({ label, wire, cls: hot ? 'nd hot' : 'nd' });
    const f = [
      [chip('Terraform', false, true), chip('AWS · GCP', true, true), chip('EKS · GKE', false, false)],
      [chip('PR', false, true), chip('pipeline', true, true), chip('ArgoCD', false, true), chip('prod', false, false)],
      [chip('legacy', false, true), chip('plan', true, true), chip('cloud', false, false)],
      [chip('metrics · logs', false, true), chip('Grafana', true, true), chip('alerts', false, false)],
      [chip('OIDC', false, true), chip('IAM', true, true), chip('workloads', false, false)],
      [chip('apps', false, true), chip('LLM gateway', true, true), chip('models', false, false)]
    ];
    const tags = ['AWS · GCP · Terraform · Kubernetes', 'GitHub Actions · GitLab CI · ArgoCD · Helm', 'Kubernetes · CI/CD · cloud', 'Prometheus · Grafana · Loki · Datadog', 'IAM · OIDC · Trivy · policies', 'LiteLLM · Langfuse · RAG · Kubernetes'];
    const node = (label, hot) => ({ label, cls: hot ? 'nd big hot' : 'nd big' });
    const cols = [
      [[node('Git')], [node('ArgoCD hub', true)], [node('cluster · dev'), node('cluster · uat'), node('cluster · prod')]],
      [[node('plan', true)], [node('cluster · dev')], [node('cluster · stg')], [node('cluster · prod')]],
      [[node('developer')], [node('self-service', true)], [node('env-1 · db'), node('env-2 · db'), node('off at night')]],
      [[node('Jenkins'), node('Bitbucket')], [node('phased plan', true)], [node('GitHub Actions'), node('OIDC → cloud')]]
    ].map((cs) => cs.map((nodes, i) => ({ nodes, wire: i < cs.length - 1 })));
    const ptags = ['ArgoCD · multi-cluster Kubernetes · Helm · OIDC', 'EKS · GKE · Karpenter · Terraform', 'Kubernetes · Helm · GitHub Actions · databases', 'GitHub Actions · self-hosted runners · OIDC · Helm'];
    const proj = (labels, items) => items.map((it, i) => ({ n: '0' + (i + 1), title: it[0], cols: cols[i], tags: ptags[i], steps: labels.map((label, j) => ({ label, text: it[j + 1] })) }));
    const svc = (titles, texts) => titles.map((title, i) => ({ title, text: texts[i], flow: f[i], tags: tags[i] }));
    const en = {
      navServices: 'Services', navWork: 'Projects', navAbout: 'About', cta: 'Get in touch', spain: 'Spain',
      heroText: 'Nearly ten years building and running infrastructure, from servers in a rack to Kubernetes on AWS and Google Cloud. I design platforms development teams can rely on, automate everything that can be automated and leave it all documented.',
      heroBtn: 'How I can help', heroBtn2: 'Message me on LinkedIn',
      termLabel: 'Terminal: type a command, try help', termHint: 'try: help · kubectl get skills · sudo hire-me · ↑ history · tab completes',
      pillars: [
        { n: '01', title: 'Platforms teams want to use', text: 'Self-service environments, shared pipelines and clear conventions, so developers ship without waiting on anyone.' },
        { n: '02', title: 'Secure by design', text: 'Least privilege, no stored credentials and hardened images from day one, not patched on at the end.' },
        { n: '03', title: 'Reliable and cost-aware', text: 'Observability that tells you what is going on, and a cloud bill you can explain line by line.' },
        { n: '04', title: 'From diagnosis to delivery', text: 'I review what is there, propose a realistic roadmap and see it through to production.' },
        { n: '05', title: 'Kubernetes at scale', text: 'Several clusters across AWS and Google Cloud, upgraded in place and managed from one place.' },
        { n: '06', title: 'Everything as code, everything documented', text: 'Infrastructure, configuration and runbooks live in Git, so the platform never depends on one person.' }
      ],
      svcKicker: 'services', svcTitle: 'How I can help',
      svcText: 'Whether you need someone to build a platform from scratch, modernise what you already have or strengthen your team, these are the areas where I make the biggest difference.',
      services: svc(['Cloud platforms on AWS and Google Cloud', 'CI/CD and GitOps', 'Migrations without stopping the business', 'Observability and cost control', 'Security and access', 'Infrastructure for AI'], [
        'The foundations, designed and built: accounts and projects, networking, identity and Kubernetes clusters ready for production.',
        'Fast, secure pipelines your teams can reuse, and deployments driven from Git with ArgoCD.',
        'To the cloud, to Kubernetes or to a new CI/CD tool, planned in phases so the business keeps running.',
        'Metrics, logs and alerts that make sense, and a clear view of what each service costs.',
        'Least privilege, keyless authentication and hardened images: reviewed, fixed and kept that way.',
        'AI platforms running on Kubernetes: model gateways, LLM observability and RAG services.']),
      credTitle: 'Product companies, scale-ups and consultancies, on AWS and Google Cloud.',
      credText: 'I have built and run platforms in very different settings: established products, start-ups growing fast and consulting projects for clients in several sectors. I adapt to how each team works and bring in what has already worked elsewhere.',
      workKicker: 'projects', workTitle: 'A few projects I have led',
      workText: 'Real work, told without client names: where things stood, what I built and what changed for the team.',
      projects: proj(['The starting point', 'What I did', 'What changed'], [
        ['One ArgoCD for several Kubernetes clusters', 'Each environment ran on its own Kubernetes cluster and was deployed its own way, with credentials kept in several places.', 'I designed a hub-and-spoke model: a highly available ArgoCD manages the development, staging and production clusters from one place through cloud identity, with no stored keys.', 'Every change goes through Git, anyone can see what runs where, and a new environment is a matter of configuration, not a project.'],
        ['Several production clusters, upgraded and migrated', 'Several Kubernetes clusters on AWS and Google Cloud, behind on versions and with node setups that had grown by hand.', 'I upgraded each cluster in place, without recreating it, moved autoscaling to Karpenter with node pools per type of workload and migrated all the platform tooling to the new nodes, one cluster at a time from development to production.', 'Every cluster on a supported version, no extended-support surcharge, and each workload on the nodes that suit it.'],
        ['Development environments on demand', 'Teams shared a few test environments and had to queue to use them.', 'I built isolated environments on Kubernetes that any developer can create, reset or fill with a fresh copy of the database, and that switch themselves off at night.', 'Developers test without waiting for anyone, and the cluster does not spend money while nobody is working.'],
        ['CI/CD migration without stopping delivery', 'Pipelines copied repository by repository across two tools, hard to maintain and with cloud keys inside.', 'I compared the options, presented a phased plan to leadership and carried it out: shared workflows, self-hosted runners and OIDC authentication to the cloud.', 'One way to build and deploy every application, maintained in one place, with no long-lived keys and no pause in releases.']
      ]),
      aboutKicker: 'about', aboutTitle: 'An engineer who owns the platform end to end.',
      about1: 'I have spent almost a decade on both sides of infrastructure: building it and keeping it running. I have led migrations, designed platforms from scratch, written technical roadmaps for leadership and worked side by side with development teams, at product companies and consultancies alike.',
      about2: 'I learn new stacks fast, I explain technical decisions in plain language and I like teams to work better when I leave than when I arrived. Whether you need someone to take ownership of your platform or an extra pair of hands for a demanding project, I can make an impact from the first week.',
      about3: 'Outside work I run my own Kubernetes cluster at home, all built with code, where I try new tools before bringing them to a project.',
      ctaBtn: 'Message me on LinkedIn', ctaTitle: 'Shall we talk?', ctaText: 'A new role, a project or a platform that needs a hand. Message me on LinkedIn and I will get back to you.'
    };
    const esT = {
      navServices: 'Servicios', navWork: 'Proyectos', navAbout: 'Sobre mí', cta: 'Contacto', spain: 'España',
      heroText: 'Casi diez años construyendo y operando infraestructura, desde servidores en un rack hasta Kubernetes en AWS y Google Cloud. Diseño plataformas en las que los equipos de desarrollo pueden confiar, automatizo todo lo que se puede automatizar y lo dejo todo documentado.',
      heroBtn: 'En qué puedo ayudarte', heroBtn2: 'Escríbeme por LinkedIn',
      termLabel: 'Terminal: escribe un comando, prueba help', termHint: 'prueba: help · kubectl get skills · sudo hire-me · ↑ historial · tab completa',
      pillars: [
        { n: '01', title: 'Plataformas que los equipos quieren usar', text: 'Entornos de autoservicio, pipelines compartidos y convenciones claras, para que los desarrolladores desplieguen sin esperar a nadie.' },
        { n: '02', title: 'Seguridad desde el diseño', text: 'Mínimo privilegio, sin credenciales guardadas e imágenes bastionadas desde el primer día, no como un parche al final.' },
        { n: '03', title: 'Fiable y con los costes bajo control', text: 'Observabilidad que te dice qué está pasando y una factura cloud que puedes explicar línea a línea.' },
        { n: '04', title: 'Del diagnóstico a la entrega', text: 'Reviso lo que hay, propongo una hoja de ruta realista y la llevo hasta producción.' },
        { n: '05', title: 'Kubernetes a escala', text: 'Varios clústeres en AWS y Google Cloud, actualizados en caliente y gestionados desde un único punto.' },
        { n: '06', title: 'Todo como código y documentado', text: 'Infraestructura, configuración y procedimientos en Git, para que la plataforma nunca dependa de una sola persona.' }
      ],
      svcKicker: 'servicios', svcTitle: 'En qué puedo ayudarte',
      svcText: 'Tanto si necesitas a alguien que construya una plataforma desde cero como si quieres modernizar la que ya tienes o reforzar tu equipo, estas son las áreas en las que más aporto.',
      services: svc(['Plataformas cloud en AWS y Google Cloud', 'CI/CD y GitOps', 'Migraciones sin parar el negocio', 'Observabilidad y control de costes', 'Seguridad y accesos', 'Infraestructura para IA'], [
        'Los cimientos, diseñados y construidos: cuentas y proyectos, redes, identidades y clústeres de Kubernetes listos para producción.',
        'Pipelines rápidos, seguros y reutilizables, y despliegues gobernados desde Git con ArgoCD.',
        'A la nube, a Kubernetes o a otra herramienta de CI/CD, planificadas por fases para que el negocio siga funcionando.',
        'Métricas, logs y alertas con sentido, y una visión clara de lo que cuesta cada servicio.',
        'Mínimo privilegio, autenticación sin claves e imágenes bastionadas: revisado, corregido y mantenido.',
        'Plataformas de IA sobre Kubernetes: gateways de modelos, observabilidad de LLMs y servicios RAG.']),
      credTitle: 'Empresas de producto, scale-ups y consultoras, en AWS y Google Cloud.',
      credText: 'He construido y operado plataformas en contextos muy distintos: productos consolidados, startups en pleno crecimiento y proyectos de consultoría para clientes de varios sectores. Me adapto a cómo trabaja cada equipo y aporto lo que ya ha funcionado en otros sitios.',
      workKicker: 'proyectos', workTitle: 'Algunos proyectos que he liderado',
      workText: 'Trabajo real, contado sin nombres de clientes: de dónde se partía, qué construí y qué cambió para el equipo.',
      projects: proj(['El punto de partida', 'Qué hice', 'Qué cambió'], [
        ['Un solo ArgoCD para varios clústeres de Kubernetes', 'Cada entorno tenía su propio clúster de Kubernetes y se desplegaba a su manera, con credenciales guardadas en varios sitios.', 'Diseñé un modelo hub-and-spoke: un ArgoCD en alta disponibilidad gestiona desde un único punto los clústeres de desarrollo, preproducción y producción mediante la identidad del cloud, sin claves guardadas.', 'Todo cambio pasa por Git, cualquiera ve qué corre dónde y un entorno nuevo es cuestión de configuración, no un proyecto.'],
        ['Varios clústeres en producción, actualizados y migrados', 'Varios clústeres de Kubernetes en AWS y Google Cloud, con versiones atrasadas y nodos configurados a mano con el tiempo.', 'Actualicé cada clúster en caliente, sin recrearlo, pasé el autoescalado a Karpenter con grupos de nodos por tipo de carga y migré todas las herramientas de la plataforma a los nodos nuevos, clúster a clúster, de desarrollo a producción.', 'Todos los clústeres en versiones con soporte, sin el sobrecoste del soporte extendido y cada carga en los nodos que le corresponden.'],
        ['Entornos de desarrollo bajo demanda', 'Los equipos compartían unos pocos entornos de pruebas y hacían cola para usarlos.', 'Monté entornos aislados en Kubernetes que cualquier desarrollador puede crear, reiniciar o cargar con una copia reciente de la base de datos, y que se apagan solos por la noche.', 'Los desarrolladores prueban sin esperar a nadie y el clúster no gasta dinero mientras nadie trabaja.'],
        ['Migración de CI/CD sin frenar las entregas', 'Pipelines copiados repositorio a repositorio en dos herramientas, difíciles de mantener y con claves del cloud dentro.', 'Comparé las opciones, presenté un plan por fases a dirección y lo llevé a cabo: workflows compartidos, runners propios y autenticación OIDC contra el cloud.', 'Una única forma de construir y desplegar todas las aplicaciones, mantenida en un solo sitio, sin claves de larga duración y sin parar las entregas.']
      ]),
      aboutKicker: 'sobre mí', aboutTitle: 'Un ingeniero que se hace cargo de la plataforma de principio a fin.',
      about1: 'Llevo casi una década a los dos lados de la infraestructura: construyéndola y manteniéndola en marcha. He liderado migraciones, diseñado plataformas desde cero, preparado hojas de ruta técnicas para dirección y trabajado codo con codo con los equipos de desarrollo, tanto en empresas de producto como en consultoras.',
      about2: 'Me pongo al día rápido con cualquier tecnología, explico las decisiones técnicas con palabras sencillas y me gusta que, cuando me voy, el equipo funcione mejor que cuando llegué. Tanto si buscas a alguien que se haga cargo de tu plataforma como un refuerzo para un proyecto exigente, puedo aportar desde la primera semana.',
      about3: 'Fuera del trabajo tengo mi propio clúster de Kubernetes en casa, montado entero con código, donde pruebo herramientas nuevas antes de llevarlas a un proyecto.',
      ctaBtn: 'Escríbeme por LinkedIn', ctaTitle: '¿Hablamos?', ctaText: 'Un nuevo puesto, un proyecto o una plataforma que necesita una mano. Escríbeme por LinkedIn y te respondo.'
    };
    return { en, es: esT };
})();

const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const stored = (() => { try { return localStorage.getItem('lang'); } catch (e) { return null; } })();
let lang = stored === 'es' || stored === 'en' ? stored : ((navigator.languages || [navigator.language || 'en'])[0] || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';

const meta = {
  en: { title: 'Daniel Iñiguez Cabrera · Senior DevOps & Platform Engineer', desc: 'Senior DevOps and Platform Engineer in Madrid. Kubernetes platforms on AWS and Google Cloud, GitOps, secure CI/CD, observability and cost control.', skip: 'Skip to content', langGroup: 'Language' },
  es: { title: 'Daniel Iñiguez Cabrera · Senior DevOps & Platform Engineer', desc: 'Senior DevOps y Platform Engineer en Madrid. Plataformas Kubernetes en AWS y Google Cloud, GitOps, CI/CD seguro, observabilidad y control de costes.', skip: 'Saltar al contenido', langGroup: 'Idioma' }
};

function render() {
  const t = texts[lang];
  document.documentElement.lang = lang;
  document.title = meta[lang].title;
  document.querySelector('meta[name="description"]').setAttribute('content', meta[lang].desc);
  t.skip = meta[lang].skip;
  document.querySelectorAll('[data-i18n]').forEach((n) => { const v = t[n.dataset.i18n]; if (v != null) n.textContent = v; });
  $('.seg').setAttribute('aria-label', meta[lang].langGroup);
  document.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  if (input) input.setAttribute('aria-label', t.termLabel);

  const pil = $('#pillars'); pil.replaceChildren();
  t.pillars.forEach((p) => { const c = el('div', 'cell'); c.append(el('h3', null, p.title), el('p', null, p.text)); pil.append(c); });

  const svc = $('#svc'); svc.replaceChildren();
  t.services.forEach((s) => {
    const a = el('article', 'card'); const fl = el('div', 'flow'); fl.setAttribute('aria-hidden', 'true');
    s.flow.forEach((n) => { fl.append(el('span', n.cls, n.label)); if (n.wire) fl.append(el('span', 'lk')); });
    a.append(fl, el('h3', null, s.title), el('p', null, s.text), el('div', 'tags', s.tags)); svc.append(a);
  });

  const pr = $('#proj'); pr.replaceChildren();
  t.projects.forEach((p) => {
    const a = el('article', 'pj'); const top = el('div', 'pj-top'); const ti = el('div', 'pj-title');
    ti.append(el('h3', null, p.title), el('div', 'tags', p.tags));
    const dia = el('div', 'dia'); dia.setAttribute('aria-hidden', 'true');
    p.cols.forEach((col) => { const c = el('div', 'col'); col.nodes.forEach((n) => c.append(el('span', n.cls, n.label))); dia.append(c); if (col.wire) dia.append(el('span', 'lk')); });
    top.append(ti, dia);
    const steps = el('div', 'steps');
    p.steps.forEach((s) => { const d = el('div', 'step'); d.append(el('b', null, s.label), el('span', null, s.text)); steps.append(d); });
    a.append(top, steps); pr.append(a);
  });
}

/* terminal */
const body = $('#term-body');
let input = null, typedLine = null, hist = [], hpos = -1;
const cmds = ['help', 'whoami', 'kubectl get skills', 'kubectl get nodes', 'cat skills.yaml', 'cat contact.txt', 'contact', 'sudo hire-me', 'ls', 'ls services', 'clear'];

function out(cmd) {
  const es = lang === 'es';
  const c = cmd.trim().replace(/\s+/g, ' ');
  const skills = ['NAME           STATUS  TOOLS', 'cloud          Ready   aws, gcp', 'containers     Ready   kubernetes, eks, gke, helm', 'iac            Ready   terraform, terragrunt, ansible', 'delivery       Ready   github-actions, argocd, gitlab', 'observability  Ready   prometheus, grafana, loki', 'security       Ready   iam, oidc, trivy'];
  const contact = ['linkedin  ' + LI, 'github    github.com/diniguezcabrera'];
  const svcs = ['cloud-platforms/  ci-cd-gitops/  migrations/  observability/  security/  ai-infra/'];
  const map = {
    'help': es ? ['comandos disponibles:', '  whoami               quién soy', '  kubectl get skills   con qué trabajo', '  kubectl get nodes    mi homelab', '  contact              cómo contactarme', '  sudo hire-me         ya sabes que quieres', '  ls · clear'] : ['available commands:', '  whoami               who I am', '  kubectl get skills   what I work with', '  kubectl get nodes    my homelab', '  contact              how to reach me', '  sudo hire-me         you know you want to', '  ls · clear'],
    'whoami': es ? ['Daniel Iñiguez Cabrera', 'Senior DevOps & Platform Engineer · Madrid, España', 'plataformas cloud en AWS y Google Cloud'] : ['Daniel Iñiguez Cabrera', 'Senior DevOps & Platform Engineer · Madrid, Spain', 'cloud platforms on AWS and Google Cloud'],
    'kubectl get skills': skills, 'cat skills.yaml': skills,
    'kubectl get nodes': ['NAME          STATUS   ROLES           VERSION', 'lab-cp-1      Ready    control-plane   v1.36', 'lab-worker-1  Ready    <none>          v1.36', 'lab-worker-2  Ready    <none>          v1.36', 'lab-worker-3  Ready    <none>          v1.36'],
    'ls': ['skills.yaml  services/  contact.txt'], 'ls services': svcs, 'ls services/': svcs,
    'contact': contact, 'cat contact.txt': contact,
    'sudo hire-me': es ? ['[sudo] contraseña para recruiter: ********', 'acceso concedido ✓', 'escríbeme por LinkedIn y hablamos.'] : ['[sudo] password for recruiter: ********', 'access granted ✓', 'message me on LinkedIn and let’s talk.']
  };
  if (map[c]) return map[c].map((x) => [x, 'out']);
  if (c === '') return [];
  return [['zsh: command not found: ' + c.split(' ')[0] + (es ? '  (prueba help)' : '  (try help)'), 'err']];
}
function addLine(text, kind) {
  const d = el('div', 'l-' + kind);
  if (kind === 'cmd') { d.append(el('span', 'pr', '❯ '), document.createTextNode(text)); } else d.textContent = text;
  body.insertBefore(d, body.lastElementChild); body.scrollTop = body.scrollHeight;
}
function run(cmd) {
  if (cmd.trim() === 'clear') { while (body.children.length > 1) body.firstElementChild.remove(); return; }
  addLine(cmd, 'cmd'); out(cmd).forEach(([x, k]) => addLine(x, k));
}
function makeInput() {
  const row = el('div', 'line-in'); row.append(el('span', 'pr', '❯ '));
  input = el('input', 'tin'); input.id = 'term-input'; input.type = 'text';
  input.setAttribute('spellcheck', 'false'); input.setAttribute('autocomplete', 'off'); input.setAttribute('autocapitalize', 'off');
  input.setAttribute('aria-label', texts[lang].termLabel);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { const v = input.value; run(v); if (v.trim()) hist.push(v); hpos = -1; input.value = ''; }
    else if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hpos = hpos < 0 ? hist.length - 1 : Math.max(0, hpos - 1); input.value = hist[hpos]; }
    else if (e.key === 'ArrowDown' && hpos >= 0) { e.preventDefault(); hpos += 1; if (hpos >= hist.length) { hpos = -1; input.value = ''; } else input.value = hist[hpos]; }
    else if (e.key === 'Tab' && input.value) { const m = cmds.filter((c) => c.startsWith(input.value)); if (m.length) { e.preventDefault(); if (m.length === 1) input.value = m[0]; else { addLine(input.value, 'cmd'); addLine(m.join('   '), 'out'); } } }
  });
  row.append(input); return row;
}
function boot() {
  typedLine = el('div', 'l-cmd'); const txt = document.createTextNode('');
  typedLine.append(el('span', 'pr', '❯ '), txt, el('span', 'cur')); body.append(typedLine);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const script = ['whoami', 'kubectl get skills'];
  const finish = () => { typedLine.replaceWith(makeInput()); };
  if (reduce) { script.forEach(run); finish(); return; }
  let t = 600;
  script.forEach((cmd) => {
    for (let i = 1; i <= cmd.length; i++) { const part = cmd.slice(0, i); setTimeout(() => { txt.data = part; }, t); t += 55 + Math.random() * 45; }
    t += 250; setTimeout(() => { txt.data = ''; run(cmd); }, t); t += 700;
  });
  setTimeout(finish, t);
}
body.addEventListener('click', () => { if (input && !window.getSelection().toString()) input.focus({ preventScroll: true }); });

document.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang; try { localStorage.setItem('lang', lang); } catch (e) {} render();
}));
render();
boot();
}
