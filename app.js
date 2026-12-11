const paths = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M2.5 20v-1.5A3.5 3.5 0 0 1 6 15h6a3.5 3.5 0 0 1 3.5 3.5V20M16 5.2a3 3 0 0 1 0 5.6M18 15a3.5 3.5 0 0 1 3.5 3.5V20"/>',
  chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.1-.6L5 20l1.5-4A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h7"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18m-12 5h6"/>',
  next: '<path d="m10 6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  back: '<path d="m14 6-6 6 6 6"/>',
  coffee: '<path d="M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM17 9h2a2 2 0 1 1 0 4h-2M3 21h16M8 3v2m5-2v2"/>',
  leaf: '<path d="M20 4C13 4 5 7 5 14a5 5 0 0 0 5 5c7 0 10-8 10-15ZM4 21l9-10"/>',
  book: '<path d="M12 6C8.5 3.2 5.2 3.5 2 5v14c3.2-1.5 6.5-1.8 10 1 3.5-2.8 6.8-2.5 10-1V5c-3.2-1.5-6.5-1.8-10 1Zm0 0v14"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + '</svg>';
const people = [
  { id: 'michele', name: 'Michèle', age: 71, color: 'rose', interests: ['Balades', 'Photographie'], hello: 'J’aime me balader avec mon appareil. Je connais quelques coins qui valent le détour !' },
  { id: 'samir', name: 'Samir', age: 23, color: '', interests: ['Cuisine', 'Jeux de société'], hello: 'Je cherche quelqu’un pour cuisiner ou jouer aux échecs. Je peux aussi apporter le goûter.' },
  { id: 'andre', name: 'André', age: 76, color: 'dark', interests: ['Jardinage', 'Lecture'], hello: 'J’ai un petit jardin et toujours un livre à recommander. On en parle autour d’un café ?' }
];
const encounterProfiles = [
  ...people,
  { id: 'jeanne', name: 'Jeanne', age: 74, color: 'dark', interests: ['Couture', 'Friperies'], hello: 'Je sais retoucher un vêtement et j’aimerais voir ce qu’on trouve dans les friperies du quartier.' },
  { id: 'ines', name: 'Inès', age: 22, color: 'rose', interests: ['Expositions', 'Dessin'], hello: 'Au musée, je dessine une œuvre qui me plaît. J’aimerais voir laquelle quelqu’un d’autre choisirait.' },
  { id: 'marcel', name: 'Marcel', age: 80, color: '', interests: ['Football', 'Histoire de Paris'], hello: 'Je suis allé au stade pendant des années. J’aimerais revoir un match et en discuter avec quelqu’un.' },
  { id: 'nora', name: 'Nora', age: 24, color: 'dark', interests: ['Cuisine', 'Marchés'], hello: 'J’achète toujours les mêmes légumes au marché. Apprends-moi une recette, je m’occupe des courses.' },
  { id: 'farida', name: 'Farida', age: 67, color: 'rose', interests: ['Lecture', 'Théâtre'], hello: 'J’emprunte souvent des pièces à la médiathèque. Ça me plairait d’en lire une à deux, chacun son rôle.' },
  { id: 'louis', name: 'Louis', age: 20, color: '', interests: ['Échecs', 'Football'], hello: 'Je peux expliquer ce qu’est le hors-jeu. Aux échecs, j’ai encore besoin qu’on m’explique beaucoup de choses.' },
  { id: 'bernard', name: 'Bernard', age: 78, color: 'dark', interests: ['Bricolage', 'Balades'], hello: 'Je répare les petits objets qu’on croit bons à jeter. Je serais ravi de montrer comment je m’y prends.' },
  { id: 'aya', name: 'Aya', age: 19, color: 'rose', interests: ['Photo argentique', 'Paris'], hello: 'J’ai récupéré un vieux reflex. J’aimerais faire un tour dans Paris avec quelqu’un qui a connu la photo sur pellicule.' },
  { id: 'monique', name: 'Monique', age: 82, color: '', interests: ['Musique', 'Danse'], hello: 'J’aimais danser le rock. J’aimerais savoir sur quoi on danse aujourd’hui, et faire écouter deux ou trois vieux disques.' },
  { id: 'yannis', name: 'Yannis', age: 26, color: 'dark', interests: ['Musique', 'Montage audio'], hello: 'Je peux aider à enregistrer une histoire ou à faire une playlist. J’aimerais aussi découvrir des morceaux que je ne connais pas.' },
  { id: 'rene', name: 'René', age: 85, color: 'rose', interests: ['Jardinage', 'Jeux de cartes'], hello: 'Je bouture tout ce qui pousse sur mon balcon. Je peux apporter une plante ou sortir un jeu de cartes.' },
  { id: 'chloe', name: 'Chloé', age: 21, color: '', interests: ['Jardinage', 'Illustration'], hello: 'Mes plantes ne tiennent pas longtemps. Je peux troquer quelques dessins contre une leçon de jardinage.' },
  { id: 'evelyne', name: 'Évelyne', age: 70, color: 'dark', interests: ['Cinéma', 'Médiathèque'], hello: 'J’aime les séances de l’après-midi. Je serais curieuse de voir le film qu’une autre génération me conseillerait.' },
  { id: 'malik', name: 'Malik', age: 27, color: 'rose', interests: ['Cinéma', 'Jeux vidéo'], hello: 'J’aime faire découvrir des jeux à deux. On peut aussi aller au cinéma et comparer nos films préférés.' },
  { id: 'aline', name: 'Aline', age: 65, color: '', interests: ['Randonnée', 'Architecture'], hello: 'Je connais quelques passages cachés à Paris. Je propose une petite boucle, avec une pause café en chemin.' },
  { id: 'gabriel', name: 'Gabriel', age: 25, color: 'dark', interests: ['Cartes', 'Architecture'], hello: 'Je prépare des itinéraires à pied. Si tu as des souvenirs du quartier, on pourrait les ajouter à ma carte.' },
  { id: 'claude', name: 'Claude', age: 73, color: 'rose', interests: ['Peinture', 'Expositions'], hello: 'Je dessine souvent au café. Je cherche quelqu’un avec qui aller voir une expo, puis en parler tranquillement.' },
  { id: 'emma', name: 'Emma', age: 18, color: '', interests: ['Collage', 'Friperies'], hello: 'Je chine des images et des vêtements pour faire du collage. J’aimerais découvrir les styles d’une autre époque.' },
  { id: 'fatima', name: 'Fatima', age: 77, color: 'dark', interests: ['Pâtisserie', 'Récits de vie'], hello: 'Je garde mes recettes dans un carnet depuis longtemps. Je peux en apporter une et apprendre votre dessert préféré.' },
  { id: 'theo', name: 'Théo', age: 28, color: 'rose', interests: ['Pâtisserie', 'Photographie'], hello: 'Je voudrais apprendre à faire une vraie tarte maison. En échange, je peux prendre des photos pour illustrer la recette.' },
  { id: 'henri', name: 'Henri', age: 81, color: '', interests: ['Trains', 'Archives de quartier'], hello: 'J’ai travaillé près des voies ferrées. J’aimerais comparer mes photos du quartier avec ce qu’on y voit aujourd’hui.' },
  { id: 'lila', name: 'Lila', age: 23, color: 'dark', interests: ['Balades', 'Vidéo'], hello: 'Je filme les détails que je remarque en marchant. J’aimerais filmer un endroit que quelqu’un d’autre connaît par cœur.' },
  { id: 'simone', name: 'Simone', age: 86, color: 'rose', interests: ['Tricot', 'Podcasts'], hello: 'Je tricote en écoutant la radio. Si vous connaissez un bon podcast, je veux bien l’essayer pendant qu’on tricote.' },
  { id: 'noe', name: 'Noé', age: 21, color: '', interests: ['Podcasts', 'Jeux de cartes'], hello: 'Je peux montrer comment écouter un podcast sur téléphone. J’aimerais apprendre la belote, je suis toujours perdu au bout de deux tours.' },
  { id: 'jacques', name: 'Jacques', age: 69, color: 'dark', interests: ['Échecs', 'Pétanque'], hello: 'Je joue aux échecs au parc quand il fait beau. Si vous préférez, on peut commencer par une partie de pétanque.' },
  { id: 'sofia', name: 'Sofia', age: 29, color: 'rose', interests: ['Danse', 'Musique'], hello: 'J’aime apprendre une chorégraphie sur un morceau. Ça me plairait d’échanger nos chansons et nos pas préférés.' }
];
const venues = [
  { id: 'cafe', name: 'Le Café du Passage', type: 'Café', icon: 'coffee', text: 'Une table au calme pour prendre un café et discuter.', access: 'Entrée de plain-pied', cost: 'Consommation payante', activity: 'Discuter autour d’un café' },
  { id: 'parc', name: 'Le Jardin des Tilleuls', type: 'Plein air', icon: 'leaf', text: 'Des allées ombragées pour marcher ou s’installer sur un banc.', access: 'Allées pavées et bancs', cost: 'Accès libre', activity: 'Faire une promenade' },
  { id: 'biblio', name: 'La Médiathèque du Quartier', type: 'Culture', icon: 'book', text: 'Un espace de lecture pour échanger des livres ou des idées.', access: 'Ascenseur et espace assis', cost: 'Accès libre', activity: 'Partager des lectures' }
];
const venuePhotos = {
  cafe: {
    src: 'images/cafe-du-passage.jpg',
    alt: 'Une table ronde et des chaises dans un café.'
  },
  parc: {
    src: 'images/jardin-des-tilleuls.jpg',
    alt: 'Une allée ombragée bordée d’arbres et de bancs.'
  },
  biblio: {
    src: 'images/mediatheque.jpg',
    alt: 'Des rayonnages de livres dans une bibliothèque.'
  }
};
const routes = [
  { id: 'accueil', label: 'Accueil', icon: 'home' },
  { id: 'rencontres', label: 'Rencontres', icon: 'people' },
  { id: 'discussions', label: 'Discussions', icon: 'chat' },
  { id: 'calendrier', label: 'Calendrier', icon: 'cal' },
  { id: 'lieux', label: 'Lieux', icon: 'pin' }
];
const activities = [
  { id: 'seine', date: '2026-12-12', time: '14 h 30', name: 'Balade photo au bord de la Seine', type: 'Plein air', place: 'Quais de Seine · Paris', detail: 'En petit groupe, chacun photographie un détail de Paris et raconte ce qu’il lui évoque.', access: 'Parcours court, pauses possibles, chacun marche à son rythme.' },
  { id: 'musee', date: '2026-12-16', time: '11 h', name: 'Un musée, deux regards', type: 'Culture', place: 'Petit Palais · Paris', detail: 'Chacun choisit une œuvre et explique à son binôme pourquoi elle l’a arrêté. On échange les rôles à mi-parcours.', access: 'Visite courte avec temps assis prévus.' },
  { id: 'foot', date: '2026-12-19', time: '15 h', name: 'Tous en tribune', type: 'Sport', place: 'Stade de quartier · Paris', detail: 'On regarde un match de foot ensemble. Les passionnés présentent les équipes et ceux qui le souhaitent racontent leurs propres souvenirs de stade.', access: 'Activité en tant que spectateur, avec places assises prévues.' },
  { id: 'famille', date: '2026-12-22', time: '14 h', name: 'Un appel à ses proches', type: 'Numérique', place: 'Maison de quartier · Paris', detail: 'On s’exerce aux appels vidéo et au partage de photos. Les participants qui le souhaitent peuvent ensuite appeler un proche.', access: 'Accompagnement individuel, explications sur papier à emporter.' },
  { id: 'recettes', date: '2026-12-27', time: '15 h', name: 'Recettes qui se transmettent', type: 'Cuisine', place: 'Cuisine partagée · Paris', detail: 'Des binômes apportent une recette de leur choix, préparent un goûter et repartent avec les recettes des autres.', access: 'Préparation possible assise. Chaque binôme choisit ses tâches.' },
  { id: 'styles', date: '2026-12-30', time: '15 h 30', name: 'Fripes et histoires de style', type: 'Culture', place: 'Atelier de quartier · Paris', detail: 'Les uns font découvrir leurs tendances et créateurs du moment. Les autres apportent un vêtement ou une photo pour raconter une mode qu’ils ont connue.', access: 'Atelier assis, possibilité de venir avec une simple photo.' },
  { id: 'jeux', date: '2027-01-09', time: '15 h', name: 'Jeux vidéo en duo', type: 'Jeux', place: 'Médiathèque de quartier · Paris', detail: 'Des binômes découvrent un jeu coopératif. Une personne prend la manette pendant que l’autre lui donne des idées, puis on inverse.', access: 'Session d’initiation assise, aucune expérience requise.' },
  { id: 'musiques', date: '2027-01-16', time: '16 h', name: 'La playlist des générations', type: 'Musique', place: 'Maison de quartier · Paris', detail: 'Chaque personne apporte un morceau qui lui rappelle une période de sa vie. On les écoute ensemble et on compose une playlist commune.', access: 'Atelier assis en petit groupe, volume ajustable.' }
];
const longDate = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const shortMonth = new Intl.DateTimeFormat('fr-FR', { month: 'short' });
const monthDate = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });
const main = document.querySelector('#main');
const nav = document.querySelector('#nav');
const dialog = document.querySelector('#dialog');
let selected = people[0].id;
let mobileChat = false;
let filter = 'Tous';
let month = new Date(2026, 11, 1);
let dayFilter = '';
const drafts = new Map();
const chatStorageKey = 'a-deux-discussions';
let chatMessages = {};
try {
  chatMessages = JSON.parse(localStorage.getItem(chatStorageKey)) ?? {};
} catch {
  // Keep the conversation usable when browser storage is unavailable.
}
let toastTimeout;

function button(label, action, id, type = 'outline') {
  return `<button class="button ${type}" type="button" data-action="${action}"${id ? ` data-id="${id}"` : ''}>${label}</button>`;
}

function avatar(person) {
  return `<span class="avatar ${person.color}" aria-hidden="true">${person.name[0]}</span>`;
}

function interestTags(person) {
  return `<ul class="tags" aria-label="Centres d’intérêt">${person.interests.map(interest => `<li class="tag">${interest}</li>`).join('')}</ul>`;
}

function personCard(person) {
  return `<article class="card"><div class="card-content">
    <div class="card-top">${avatar(person)}<div><h3>${person.name}</h3><p>${person.age} ans</p></div></div>
    <p class="desc">${person.hello}</p>
    ${interestTags(person)}
    <div class="card-actions profile-actions">
      ${button('Discuter', 'open-chat', person.id, '')}
      <button class="text-button" type="button" data-action="person" data-id="${person.id}" aria-label="Voir le profil de ${person.name}">Voir le profil</button>
    </div>
  </div></article>`;
}

function venuePhoto(venue) {
  const { src, alt } = venuePhotos[venue.id];
  return `<img class="venue-image" src="${src}" alt="${alt}">`;
}

function venueCard(venue) {
  return `<article class="card">${venuePhoto(venue)}<div class="card-content">
    <p class="venue-type">${icon(venue.icon)} ${venue.type}</p><h3>${venue.name}</h3><p class="desc">${venue.text}</p>
    <div class="card-actions">${button('Voir le lieu', 'venue', venue.id)}</div>
  </div></article>`;
}

function heading(title, description) {
  return `<header class="page-heading"><h1>${title}</h1><p>${description}</p></header>`;
}

function home() {
  return `<section class="hero" aria-labelledby="home-title">
    <div class="hero-content">
      <h1 id="home-title">Un moment ensemble <em>change la journée.</em></h1>
      <a class="button salmon" href="#rencontres">${icon('people')} Faire connaissance</a>
    </div>
    <div class="hero-image">
      <img src="images/accueil.jpg" width="1080" height="1350" fetchpriority="high" alt="Une jeune femme et une femme âgée sourient en regardant un téléphone ensemble.">
    </div>
  </section>
  <section class="section project-intro" aria-labelledby="concept-title">
    <div>
      <h2 id="concept-title">Comment se rencontrer&nbsp;?</h2>
      <p>Une envie de discuter, un intérêt en commun ou une sortie à partager peuvent suffire pour se rencontrer. Lianéo aide les jeunes et les personnes âgées à faire le premier pas. Ensuite, chacun choisit le rythme et les activités qui lui conviennent.</p>
    </div>
    <div class="pathway" aria-label="Les étapes d’une rencontre">
      <a href="#rencontres">${icon('people')} <span>Faire connaissance</span></a>
      <a href="#discussions">${icon('chat')} <span>Commencer à discuter</span></a>
      <a href="#calendrier">${icon('cal')} <span>Choisir une sortie</span></a>
    </div>
  </section>
  <section class="section benefits" aria-label="Ce que chaque génération peut y trouver">
    <article class="benefit older">
      <h2>Pour les personnes âgées</h2>
      <p>Quand on vit seul, que la famille est loin ou qu’on n’a plus de proches disponibles, les occasions de voir du monde peuvent se raréfier. Lianéo propose un premier contact qui peut devenir un rendez-vous régulier.</p>
      <ul>
        <li><strong>Avoir de la compagnie.</strong> Retrouver quelqu’un pour discuter, prendre un café ou sortir à son rythme.</li>
        <li><strong>Reprendre contact avec ses proches, si on en a envie.</strong> Se faire accompagner pour envoyer un message, partager des photos ou passer un appel vidéo.</li>
        <li><strong>Découvrir ce qui intéresse les jeunes.</strong> Parler des modes et de l’actualité, écouter une nouvelle musique ou essayer un jeu, tout en partageant ses propres goûts et savoir-faire.</li>
      </ul>
    </article>
    <article class="benefit younger">
      <h2>Pour les jeunes</h2>
      <p>Consacrer du temps à quelqu’un est un geste de solidarité concret. C’est aussi une occasion de découvrir le quotidien et le point de vue d’une personne qui a grandi à une autre époque.</p>
      <ul>
        <li><strong>Apprendre de l’autre.</strong> Écouter des récits de vie, découvrir un métier, une recette, un jeu ou une autre façon de voir les choses.</li>
        <li><strong>Prendre une initiative.</strong> Proposer une balade, préparer une visite ou organiser une sortie qui convient à tout le monde.</li>
        <li><strong>Partager ses passions.</strong> Faire découvrir un match, un jeu vidéo, un artiste ou une tendance et voir ce que ces découvertes inspirent à l’autre.</li>
      </ul>
    </article>
  </section>`;
}

function locations() {
  const options = ['Tous', ...venues.map(venue => venue.type)];
  const chosen = filter === 'Tous' ? venues : venues.filter(venue => venue.type === filter);
  return heading('Où se retrouver', 'Choisissez un cadre qui vous convient à tous les deux.') +
    `<div class="filters" aria-label="Filtrer les lieux">${options.map(option => `<button type="button" class="filter" data-action="filter" data-id="${option}" aria-pressed="${filter === option}">${option}</button>`).join('')}</div>
    <div class="cards">${chosen.map(venueCard).join('')}</div>`;
}

function dateFromKey(key) {
  const [year, monthNumber, day] = key.split('-').map(Number);
  return new Date(year, monthNumber - 1, day, 12);
}

function dateKey(day) {
  const monthNumber = String(month.getMonth() + 1).padStart(2, '0');
  return `${month.getFullYear()}-${monthNumber}-${String(day).padStart(2, '0')}`;
}

function eventCard(event) {
  const date = dateFromKey(event.date);
  return `<article class="event-card">
    <div class="event-date" aria-hidden="true"><strong>${Number(event.date.slice(-2))}</strong><span>${shortMonth.format(date)}</span></div>
    <div class="event-content"><p class="subtle">${longDate.format(date)} · ${event.time} · ${event.type}</p>
    <h3><button type="button" class="event-link" data-action="event" data-id="${event.id}">${event.name}</button></h3>
    <p class="event-place">${icon('pin')} ${event.place}</p></div>
  </article>`;
}

function calendar() {
  const firstDay = (month.getDay() + 6) % 7;
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const monthEvents = activities.filter(event => event.date.startsWith(dateKey(1).slice(0, 7)));
  const visibleEvents = dayFilter ? monthEvents.filter(event => event.date === dayFilter) : monthEvents;
  const dayCells = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const key = dateKey(day);
    const eventCount = monthEvents.filter(event => event.date === key).length;
    if (!eventCount) return `<span class="calendar-date">${day}</span>`;
    const label = `${longDate.format(dateFromKey(key))}, ${eventCount} activité${eventCount === 1 ? '' : 's'}`;
    return `<button class="calendar-date has-event" type="button" data-action="calendar-day" data-id="${key}" aria-label="${label}" aria-pressed="${dayFilter === key}">${day}<span class="calendar-dot" aria-hidden="true"></span></button>`;
  }).join('');
  const title = dayFilter ? longDate.format(dateFromKey(dayFilter)) : 'Suggestions du mois';
  return heading('Calendrier des activités', 'Trouvez des idées de sorties à partager à Paris.') +
    `<div class="calendar-layout">
      <section class="calendar-panel" aria-labelledby="calendar-month">
        <div class="calendar-header">
          <button type="button" class="close" data-action="previous-month" aria-label="Mois précédent">${icon('back')}</button>
          <h2 id="calendar-month" aria-live="polite">${monthDate.format(month)}</h2>
          <button type="button" class="close" data-action="next-month" aria-label="Mois suivant">${icon('next')}</button>
        </div>
        <div class="calendar-cells">
          ${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => `<span class="calendar-weekday">${day}</span>`).join('')}
          ${'<span aria-hidden="true"></span>'.repeat(firstDay)}
          ${dayCells}
        </div>
        <p class="calendar-legend"><span class="calendar-dot" aria-hidden="true"></span> Jour avec une activité</p>
      </section>
      <section class="calendar-agenda" aria-labelledby="agenda-title">
        <div class="calendar-agenda-heading">
          <h2 id="agenda-title">${title}</h2>
          ${dayFilter ? '<button class="text-button" type="button" data-action="all-days">Voir tout le mois</button>' : ''}
        </div>
        <div class="event-list">${visibleEvents.length ? visibleEvents.map(eventCard).join('') : '<p class="empty">Aucune sortie suggérée ce mois-ci.</p>'}</div>
      </section>
    </div>`;
}

function escapeText(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function messageBubble(message) {
  if (typeof message === 'string') return `<p class="bubble mine">${escapeText(message)}</p>`;
  const venue = venues.find(item => item.id === message.venue);
  if (!venue) return '';
  const time = message.time.replace(':', ' h ');
  return `<div class="bubble mine meeting">
    <strong>${icon('cal')} Proposition de rendez-vous</strong>
    <span>${longDate.format(dateFromKey(message.date))} à ${escapeText(time)}</span>
    <span>${venue.name} · ${venue.activity}</span>
  </div>`;
}

function discussion() {
  const person = encounterProfiles.find(person => person.id === selected);
  const contacts = encounterProfiles.filter(item => people.includes(item) || item.id === selected || chatMessages[item.id]?.length);
  const threads = contacts.map(item => `<button type="button" class="thread" data-action="thread" data-id="${item.id}" aria-current="${item.id === selected}">${avatar(item)}<span class="thread-text"><strong>${item.name}</strong><span class="subtle">${item.interests.join(' · ')}</span></span></button>`).join('');
  return heading('Discussions', 'Faites connaissance et trouvez un moment pour vous voir.') +
    `<div class="chat-layout ${mobileChat ? 'has-active' : ''}">
      <aside class="threads" aria-label="Conversations">${threads}</aside>
      <section class="conversation" aria-label="Discussion avec ${person.name}">
        <header class="chat-header">
          <div class="card-top"><button class="back-threads" type="button" data-action="back" aria-label="Revenir aux discussions">${icon('back')}</button>${avatar(person)}<div><h2 tabindex="-1">${person.name}</h2><p class="subtle">${person.interests[0]}</p></div></div>
          ${button(icon('cal') + ' Proposer un rendez-vous', 'meeting')}
        </header>
        <div class="message-list" role="log" aria-label="Messages">
          <p class="bubble">${person.hello}</p>
          ${(chatMessages[person.id] ?? []).map(messageBubble).join('')}
        </div>
        <form class="chat-form" id="chat-form"><input name="message" aria-label="Message" placeholder="Écrire un message…" maxlength="500" required value="${escapeText(drafts.get(person.id) ?? '')}"><button class="button" type="submit">Envoyer</button></form>
      </section>
    </div>`;
}

function render() {
  const requested = location.hash.slice(1);
  const page = routes.some(route => route.id === requested) ? requested : 'accueil';
  nav.innerHTML = routes.map(route => `<a class="nav-link" href="#${route.id}"${page === route.id ? ' aria-current="page"' : ''}>${icon(route.icon)}${route.label}</a>`).join('');
  if (page === 'accueil') main.innerHTML = home();
  if (page === 'rencontres') main.innerHTML = heading('Faire connaissance', 'Découvrez les personnes et les intérêts que vous pourriez partager.') + `<div class="cards">${encounterProfiles.map(personCard).join('')}</div>`;
  if (page === 'discussions') {
    main.innerHTML = discussion();
    scrollMessages();
  }
  if (page === 'calendrier') main.innerHTML = calendar();
  if (page === 'lieux') main.innerHTML = locations();
}

function showModal(title, content) {
  dialog.innerHTML = `<div class="modal-content">
    <header class="modal-header"><h2 id="modal-title">${title}</h2><button class="close" type="button" data-action="close" aria-label="Fermer">${icon('close')}</button></header>
    <div class="modal-body">${content}</div>
  </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.close').focus();
}

function scrollMessages() {
  const log = main.querySelector('.message-list');
  log.scrollTop = log.scrollHeight;
}

function openChat(id) {
  selected = id;
  mobileChat = true;
  if (dialog.open) dialog.close();
  if (location.hash === '#discussions') {
    render();
    main.querySelector('.chat-header h2').focus({ preventScroll: true });
  } else {
    location.hash = '#discussions';
  }
}

function saveMessage(id, message) {
  chatMessages[id] = [...(chatMessages[id] ?? []), message];
  try {
    localStorage.setItem(chatStorageKey, JSON.stringify(chatMessages));
  } catch {
    // Messages remain visible in the current tab.
  }
}

function showMeeting(venueId) {
  const person = encounterProfiles.find(item => item.id === selected);
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const contactField = venueId
    ? `<label>Avec qui ?
        <select name="person">${encounterProfiles.map(item => `<option value="${item.id}"${item.id === selected ? ' selected' : ''}>${item.name}</option>`).join('')}</select>
      </label>`
    : `<input type="hidden" name="person" value="${person.id}">`;
  showModal(venueId ? 'Proposer un rendez-vous' : 'Un rendez-vous avec ' + person.name, `
    <form class="fields" id="meeting-form">
      ${contactField}
      <label>Lieu
        <select name="venue">${venues.map(item => `<option value="${item.id}"${item.id === venueId ? ' selected' : ''}>${item.name}</option>`).join('')}</select>
      </label>
      <div class="field-row">
        <label>Jour <input type="date" name="date" min="${minDate}" required></label>
        <label>Heure <input type="time" name="time" required></label>
      </div>
      <button class="button" type="submit">Ajouter à la discussion</button>
    </form>`);
}

function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.hidden = true; }, 3500);
}

document.addEventListener('click', event => {
  if (event.target.closest('.skip')) {
    event.preventDefault();
    main.focus();
    return;
  }
  const trigger = event.target.closest('button[data-action]');
  if (!trigger) return;
  const { action, id } = trigger.dataset;
  if (action === 'close') dialog.close();
  if (action === 'person') {
    const person = encounterProfiles.find(person => person.id === id);
    const chatButton = button(icon('chat') + ' Discuter avec ' + person.name, 'open-chat', id, '');
    showModal(person.name + ', ' + person.age + ' ans', `<p>${person.hello}</p>${interestTags(person)}${chatButton}`);
  }
  if (action === 'open-chat' || action === 'thread') openChat(id);
  if (action === 'back') {
    mobileChat = false;
    render();
    main.querySelector('[aria-current=true]')?.focus();
  }
  if (action === 'filter') {
    filter = id;
    render();
    main.querySelector('[aria-pressed=true]')?.focus();
  }
  if (action === 'previous-month' || action === 'next-month') {
    const offset = action === 'previous-month' ? -1 : 1;
    month = new Date(month.getFullYear(), month.getMonth() + offset, 1);
    dayFilter = '';
    render();
    main.querySelector(`[data-action="${action}"]`)?.focus();
  }
  if (action === 'calendar-day' || action === 'all-days') {
    const previousDay = dayFilter;
    dayFilter = action === 'calendar-day' && previousDay !== id ? id : '';
    render();
    main.querySelector(`[data-id="${id ?? previousDay}"]`)?.focus();
  }
  if (action === 'event') {
    const item = activities.find(activity => activity.id === id);
    showModal(item.name, `<p class="subtle">${item.type}</p><p>${item.detail}</p><dl>
      <dt>Créneau suggéré</dt><dd>${longDate.format(dateFromKey(item.date))} à ${item.time}</dd>
      <dt>Lieu suggéré</dt><dd>${item.place}</dd>
      <dt>Comment se déroule l’activité</dt><dd>${item.access}</dd>
    </dl>`);
  }
  if (action === 'venue') {
    const venue = venues.find(venue => venue.id === id);
    showModal(venue.name, `${venuePhoto(venue)}<p>${venue.text}</p><dl><dt>Activité</dt><dd>${venue.activity}</dd><dt>Accès</dt><dd>${venue.access}</dd><dt>Prix</dt><dd>${venue.cost}</dd></dl>${button('Proposer un rendez-vous ici', 'meeting', id, '')}`);
  }
  if (action === 'meeting') showMeeting(id);
});

document.addEventListener('input', event => {
  if (event.target.matches('#chat-form input')) drafts.set(selected, event.target.value);
});

document.addEventListener('submit', event => {
  if (event.target.id === 'meeting-form') {
    event.preventDefault();
    const { person, venue, date, time } = Object.fromEntries(new FormData(event.target));
    saveMessage(person, { venue, date, time });
    openChat(person);
    notify('Proposition ajoutée à la discussion.');
    return;
  }
  if (event.target.id !== 'chat-form') return;
  event.preventDefault();
  const input = event.target.elements.message;
  const message = input.value.trim();
  if (!message) return;
  saveMessage(selected, message);
  drafts.delete(selected);
  input.value = '';
  main.querySelector('.message-list').insertAdjacentHTML('beforeend', messageBubble(message));
  scrollMessages();
  input.focus();
});

window.addEventListener('hashchange', () => {
  if (location.hash !== '#discussions') mobileChat = false;
  render();
  const focusTarget = mobileChat ? main.querySelector('.chat-header h2') : main;
  focusTarget.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});
render();

const launchIntro = document.querySelector('.launch-intro');
launchIntro.querySelector('img').decode().then(() => {
  launchIntro.hidden = false;
}, () => {
  // Leave the page visible if the logo is unavailable.
});
