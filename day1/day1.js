// the Class template/blueprint/prototype (Encapsulation)
class Animal {
    constructor(name, species) {
        this.name = name;
        this.species = species;
        this.hunger = 50;
    }

    makeSound() {
        console.log(`${this.name} makes a sound ...`);
    }

    eat() {
        this.hunger = this.hunger - 10;
        console.log(
            `${this.name} the ${this.species} ate some food. Hunger level is now ${this.hunger}.`
        );
    }
}

// specialized classes (Inheritance)
class Mammal extends Animal {
    constructor(name, species, furColor) {
        super(name, species); // Must call super() before accessing 'this'
        this.furColor = furColor;
    }

    groom() {
        console.log(`${this.name} grooms its beautiful ${this.furColor} fur.`);
    }
}

class Bird extends Animal {
    constructor(name, species, wingSpan) {
        super(name, species);
        this.wingSpan = wingSpan;
    }

    // this is an example of Polymorphism; override the parent's method
    makeSound() {
        console.log(`${this.name} chirps: Tweet! Tweet!`);
    }

    fly() {
        console.log(`${this.name} takes to the sky, showing off a ${this.wingSpan} wingspan!`);
    }
}

class Reptile extends Animal {
    constructor(name, species, scaleColor) {
        super(name, species);
        this.scaleColor = scaleColor; // New property specifically for reptiles
    }

    baskInSun() {
        console.log(`${this.name} is basking in the sun to warm up its ${this.scaleColor} scales.`);
    }

    // Polymorphism
    makeSound() {
        console.log(`${this.name} hisses: Ssssss!`);
    }
}

// ==========================================
//  THE ZOO STORY 
// ==========================================

console.log(" Welcome to the JavaScript OOP Zoo! \n");

// 1. Instantiating our new zoo animals (Object Creation)
const tiger = new Mammal("Shere Khan", "Bengal Tiger", "Orange-and-Black");
const eagle = new Bird("Aquila", "Bald Eagle", "7 feet");
const snake = new Reptile("Kaa", "Python", "Green");

console.log("--- Morning Routine ---");
// 2. Using methods (Inheritance & Polymorphism in action)
tiger.makeSound(); // Uses base Animal method
eagle.makeSound(); // Uses Bird's overridden method (Polymorphism)
snake.makeSound(); // Uses Reptile's overridden method (Polymorphism)

console.log("\n--- Feeding Time ---");
tiger.eat(); // Inherited from Animal
snake.eat(); // Inherited from Animal
console.log(`(Aquila the Eagle is still full, his hunger is at ${eagle.hunger})`);

console.log("\n--- Afternoon Activities ---");
tiger.groom();
eagle.fly();
snake.baskInSun();

console.log("\n The sun sets. The zoo is now closed. Goodnight animals!");
