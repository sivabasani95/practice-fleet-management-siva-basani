// ============================================
// Fleet Management System
// ============================================

// 1️. Define the Vehicle Class
class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
  }

  // 2️. Add Methods
  // Increase mileage when the vehicle is driven
  drive(distance) {
    this.mileage += distance;
    console.log(`${this.make} ${this.model} drove ${distance} miles.`);
  }

  // Return a formatted string with vehicle details
  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} miles`;
  }
}

// 3. Create and Use Vehicle Objects
const car = new Vehicle("Car", "Toyota", "Camry", 2020);
const truck = new Vehicle("Truck", "Ford", "F-150", 2018, 25000);
const motorcycle = new Vehicle("Motorcycle", "Honda", "CBR500R", 2022, 5000);

// Simulate trips
car.drive(150);
truck.drive(300);
motorcycle.drive(100);

// Display details
console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());
