const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "https://via.placeholder.com/120x120?text=Marco"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "https://via.placeholder.com/120x120?text=Laura"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "https://via.placeholder.com/120x120?text=Giorgio"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "https://via.placeholder.com/120x120?text=Marta"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "https://via.placeholder.com/120x120?text=Roberto"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "https://via.placeholder.com/120x120?text=Daniela"
  }
];

// Funzione per creare le card
function createTeamCards() {
  const container = document.querySelector('.team-container');
  teamMembers.forEach(member => {
    const card = document.createElement('div');
    card.className = 'team-member';
    card.innerHTML = `
      <img src="${member.img}" alt="${member.name}">
      <h3>${member.name}</h3>
      <p>${member.role}</p>
      <div class="social-links">
        <a href="mailto:${member.email}">Email</a>
      </div>
    `;
    container.appendChild(card);
  });
}

// Chiama la funzione quando la pagina è caricata
document.addEventListener('DOMContentLoaded', createTeamCards);

