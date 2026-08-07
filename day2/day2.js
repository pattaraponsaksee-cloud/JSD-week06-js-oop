import { createInterface } from "node:readline";

class Animal {
  constructor(name, species, symbol) {
    this.name = name;
    this.species = species;
    this.symbol = symbol;
  }

  describe() {
    return `${this.name} is a ${this.species}.`;
  }

  makeSound() {
    return `${this.name} makes a sound.`;
  }
}

class Tiger extends Animal {
  constructor(name) {
    super(name, "tiger", "🐅");
  }

  makeSound() {
    return `${this.name} roars fiercely!`;
  }
}

class Eagle extends Animal {
  constructor(name) {
    super(name, "eagle", "🦅");
  }

  makeSound() {
    return `${this.name} screeches!`;
  }
}

class Python extends Animal {
  constructor(name) {
    super(name, "python", "🐍");
  }

  makeSound() {
    return `${this.name} hisses loudly!`;
  }
}

class Visitor {
  constructor(name, position = 0) {
    this.name = name;
    this.position = position;
  }

  moveRight(maximumPosition) {
    if (this.position < maximumPosition) {
      this.position++;
      return `${this.name} walks to the right.`;
    }

    return `${this.name} is already at the end of the zoo path.`;
  }

  moveLeft() {
    if (this.position > 0) {
      this.position--;
      return `${this.name} walks to the left.`;
    }

    return `${this.name} is already at the entrance.`;
  }
}

const animals = [
  new Tiger("Shere Khan"),
  new Eagle("Aquila"),
  new Python("Kaa")
];

const zooPath = [
  {
    symbol: "🚪",
    name: "Entrance",
    description:
      "The main entrance to the zoo. The morning visitors are arriving.",
  },
  {
    symbol: animals[0].symbol,
    name: "Tiger enclosure",
    animal: animals[0],
  },
  {
    symbol: "🌳",
    name: "Garden",
    description: "A quiet garden with large trees and shaded benches.",
  },
  {
    symbol: animals[1].symbol,
    name: "Eagle aviary",
    animal: animals[1],
  },
  {
    symbol: animals[2].symbol,
    name: "Reptile house",
    animal: animals[2],
  },
  {
    symbol: "🍽️",
    name: "Food court",
    description: "The food court smells like popcorn and fresh fruit.",
  },
];

const zooName = "Loki_Earth26Zoo";
const visitor = new Visitor("Bank");

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function showZooDirectory() {
  console.log("\nZoo directory");
  console.table(
    animals.map((animal) => ({
      name: animal.name,
      species: animal.species,
      symbol: animal.symbol,
    })),
  );
}

function displayZoo() {
  const bannerRow = [`=== ${zooName} ===`];
  const placesRow = zooPath.map((location) => location.symbol);
  const pathwayRow = zooPath.map(() => "⬜");

  pathwayRow[visitor.position] = "🧑";

  console.log("");
  console.log(bannerRow.join(""));
  console.log(placesRow.join(" — "));
  console.log(pathwayRow.join(" — "));
}

function inspectLocation() {
  const location = zooPath[visitor.position];

  console.log(`\nYou are at: ${location.name}`);

  if (location.animal) {
    console.log(location.animal.describe());
    console.log(location.animal.makeSound());
  } else {
    console.log(location.description);
  }
}

function handleCommand(command) {
  if (command === "l") {
    console.log(visitor.moveLeft());
  } else if (command === "r") {
    console.log(visitor.moveRight(zooPath.length - 1));
  } else if (command === "i") {
    inspectLocation();
  } else if (command === "d") {
    showZooDirectory();
  } else {
    console.log("Please enter l, r, i, d, or q.");
  }
}

function prepareAnimalFood() {
  console.log("\nThe zookeeper is preparing the animal feed...");

  setTimeout(() => {
    console.log("The animal feed is ready.");
  }, 9000);

  console.log("Visitors can continue exploring.");
}

function askForCommand() {
  rl.question(
    "\n[l] Left | [r] Right | [i] Inspect | [d] Directory | [q] Quit\n> ",
    (answer) => {
      const command = answer.trim().toLowerCase();

      if (command === "q") {
        console.log("\nThank you for visiting the JS Terminal Zoo.");
        rl.close();
        return;
      }

      handleCommand(command);
      displayZoo();
      askForCommand();
    },
  );
}

console.log(`Welcome to the ${zooName} Explorer.`);
showZooDirectory();
displayZoo();
inspectLocation();
prepareAnimalFood();
askForCommand();