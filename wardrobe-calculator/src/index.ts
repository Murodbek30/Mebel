import { Calculator } from './calculator';

const calculator = new Calculator();

// Example input dimensions (in meters)
const height = 2.0; // Height of the wardrobe
const width = 1.5;  // Width of the wardrobe
const depth = 0.6;  // Depth of the wardrobe

// Calculate the total area of material needed
const totalArea = calculator.calculateMaterialArea(height, width, depth);
console.log(`Total material area required: ${totalArea} square meters`);

// Calculate the total cost including fittings and installation
const totalCost = calculator.calculateTotalCost(height, width, depth);
console.log(`Total cost including fittings and installation: ${totalCost} currency units`);