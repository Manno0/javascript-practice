let positions = ["forward", "midfielder", "defender", "goalkeeper"];

let players = [
  { name: "Sergio Almirón", position: positions[0], isCaptain: false },
  { name: "Sergio Batista", position: positions[1], isCaptain: false },
  { name: "Ricardo Bochini", position: positions[1], isCaptain: false },
  { name: "Claudio Borghi", position: positions[1], isCaptain: false },
  { name: "José Luis Brown", position: positions[2], isCaptain: false },
  { name: "Daniel Passarella", position: positions[2], isCaptain: false },
  { name: "Jorge Burruchaga", position: positions[0], isCaptain: false },
  { name: "Néstor Clausen", position: positions[2], isCaptain: false },
  { name: "José Luis Cuciuffo", position: positions[2], isCaptain: false },
  { name: "Diego Maradona", position: positions[1], isCaptain: false },
  { name: "Jorge Valdano", position: positions[0], isCaptain: false },
  { name: "Héctor Enrique", position: positions[1], isCaptain: false },
  { name: "Oscar Garré", position: positions[2], isCaptain: false },
  { name: "Ricardo Giusti", position: positions[1], isCaptain: false },
  { name: "Luis Islas", position: positions[3], isCaptain: false },
  { name: "Julio Olarticoechea", position: positions[2], isCaptain: false },
  { name: "Pedro Pasculli", position: positions[0], isCaptain: false },
  { name: "Nery Pumpido", position: positions[3], isCaptain: false },
  { name: "Oscar Ruggeri", position: positions[2], isCaptain: false },
  { name: "Carlos Tapia", position: positions[1], isCaptain: false },
  { name: "Marcelo Trobbiani", position: positions[1], isCaptain: false },
  { name: "Héctor Zelada", position: positions[3], isCaptain: true }
];

let footballTeam = {
  team: "Argentina",
  year: 1986,
  headCoach: "Carlos Bilardo",
  players: players
};

let team = document.getElementById("team")
let year = document.getElementById("year")
let coach = document.getElementById("head-coach")

team.innerHTML = footballTeam.team;
year.innerHTML = footballTeam.year;
coach.innerHTML = footballTeam.headCoach;

let playersDropdownList = document.getElementById("players");
let cards = document.getElementById("player-cards")
function displayCards(players){
  cards.innerHTML = 
  players.map(({ name, position, isCaptain }) => {
      return `
        <div class="player-card">
          <h2>${isCaptain ? "(Captain) " : ""}${name}</h2>
          <p>Position: ${position}</p>
        </div>
      `;
    })
    .join("");
}
displayCards(footballTeam.players);
let selectedPlayers = []

playersDropdownList.addEventListener("change",(e)=>{
  let selected = e.target.value;
  if(selected === "all"){
    selectedPlayers = footballTeam.players
  } else{
    selectedPlayers =  footballTeam.players.filter((player)=>player.position == selected)
  }
  displayCards(selectedPlayers)
})

