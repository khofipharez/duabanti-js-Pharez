class TransportVehicle {
    constructor(routeNumber, farePrice) {
        this.routeNumber = routeNumber;
        this.farePrice = farePrice;
        this.passengerCount = 0;
    }

    boardPassengers(count) {
        this.passengerCount += count;
        console.log(`${count} passengers boarded route ${this.routeNumber}. Total: ${this.passengerCount}`);
    }

    calculateTotalRevenue() {
        return this.passengerCount * this.farePrice;
    }

    summary() {
        return `Route ${this.routeNumber} has ${this.passengerCount} passengers. Total revenue: GHS ${this.calculateTotalRevenue().toFixed(2)}.`;
    }
}


class Trotro extends TransportVehicle {
    constructor(routeNumber, farePrice, terminalName, conductorName) {
        super(routeNumber, farePrice);
        this.terminalName = terminalName;
        this.conductorName = conductorName;
    }

    callPassengers() {
        console.log(`${this.conductorName} is shouting: "Circle! Circle! By-pass! Inside free!" at ${this.terminalName}.`);
    }

    // Overriding / adding a unique method
    announceNextStop(stopName) {
        console.log(`Conductor ${this.conductorName}: "Wura pɛpɛɛpɛ! Next stop is ${this.terminalName} -> ${stopName}!"`);
    }

    // Stretch: Getter for formatted details
    get vehicleDetails() {
        return `Terminal: ${this.terminalName}, Conductor: ${this.conductorName}`;
    }
}


const trotroOne = new Trotro("Circle - Achimota", 5.50, "Kwame Nkrumah Circle", "Kwame");
const trotroTwo = new Trotro("Madina - Legon", 4.00, "Madina Zongo Junction", "Yaw");
const trotroThree = new Trotro("Kasoa - 37", 8.00, "Kasoa Station", "Kofi");


trotroOne.callPassengers();
trotroOne.boardPassengers(15);
trotroOne.announceNextStop("Ofankor Barrier");

trotroTwo.boardPassengers(12);
trotroThree.boardPassengers(20);


console.log("--- Trip Summaries ---");
console.log(trotroOne.summary());
console.log(trotroTwo.summary());
console.log(trotroThree.summary());


console.log(trotroOne.vehicleDetails);