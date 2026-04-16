const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const creatureName = document.getElementById("creature-name");
const creatureId = document.getElementById("creature-id");
const creatureWeight = document.getElementById("weight");
const creatureHeight = document.getElementById("height");
const creatureTypes = document.getElementById("types");
const hp = document.getElementById("hp");
const attack = document.getElementById("attack");
const defense = document.getElementById("defense");
const specialAttack = document.getElementById("special-attack");
const specialDefense = document.getElementById("special-defense");
const speed = document.getElementById("speed");

searchButton.addEventListener('click', creatureFind)
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    creatureFind()
  }
})

async function creatureFind() {
  try {
    const response = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${searchInput.value.toLowerCase()}`);

    if (!response.ok) {
      throw new Error('Error!')
    }

  const data = await response.json();

  const {name, weight, height, id, stats, types} = data;

  creatureName.innerHTML = name.toUpperCase();
  creatureId.innerHTML = id;
  creatureWeight.innerHTML = `Weight: ${weight}`;
  creatureHeight.innerHTML = `Height: ${height}`;
 creatureTypes.innerHTML = data.types
      .map(obj => `<span>${obj.name.toUpperCase()}</span>`)
      .join('');


  hp.innerHTML = stats[0].base_stat;
  attack.innerHTML = stats[1].base_stat;
  defense.innerHTML = stats[2].base_stat;
  specialAttack.innerHTML = stats[3].base_stat;
  specialDefense.innerHTML = stats[4].base_stat;
  speed.innerHTML = stats[5].base_stat;
  

  
  console.log(data);
  } catch(err) {
    alert('Creature not found')
    console.log(err.message)
}
  
} 

