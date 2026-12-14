// Батьківський клас зі спільною логікою персонажів
class Character {
  // Приватна властивість (інкапсуляція): змінюється лише методами класу
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }

  get health() {
    return this.#health;
  }

  attack(target) {
    console.log(`${this.name} атакує ${target.name} і завдає ${this.attackPower} шкоди.`);
    target.takeDamage(this.attackPower);
  }

  takeDamage(damage) {
    // Здоров'я не може бути меншим за 0
    this.#health = Math.max(0, this.#health - damage);
  }

  showStatus() {
    console.log(`${this.name}: ${this.#health} HP, сила атаки ${this.attackPower}`);
  }

  isAlive() {
    return this.#health > 0;
  }
}

class Player extends Character {
  constructor(name) {
    super(name, 100, 20);
    this.inventory = ["меч", "щит", "зілля здоров'я"];
  }

  showStatus() {
    super.showStatus();
    console.log(`Інвентар: ${this.inventory.join(", ")}`);
  }
}

class Monster extends Character {
  constructor(name) {
    super(name, 80, 15);
  }
}

const player = new Player("Герой");
const monster = new Monster("Монстр");

console.log("=== Битва з монстром ===");
player.showStatus();
monster.showStatus();

let round = 1;

// Битва триває, поки обидва живі
while (player.isAlive() && monster.isAlive()) {
  console.log(`\n--- Раунд ${round} ---`);

  player.attack(monster);

  // Монстр відповідає лише тоді, коли він ще живий
  if (monster.isAlive()) {
    monster.attack(player);
  }

  player.showStatus();
  monster.showStatus();
  round++;
}

console.log("\n=== Результат ===");
if (player.isAlive()) {
  console.log("Перемога! Герой переміг монстра.");
} else {
  console.log("Поразка! Монстр переміг героя.");
}
