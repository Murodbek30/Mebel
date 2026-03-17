class Calculator {
    private height: number;
    private width: number;
    private depth: number;
    private materialCostPerSquareMeter: number;
    private fittingsCost: number;

    constructor(height: number, width: number, depth: number, materialCostPerSquareMeter: number, fittingsCost: number) {
        this.height = height;
        this.width = width;
        this.depth = depth;
        this.materialCostPerSquareMeter = materialCostPerSquareMeter;
        this.fittingsCost = fittingsCost;
    }

    calculateVolume(): number {
        return this.height * this.width * this.depth;
    }

    calculateMaterialArea(): number {
        const area = 2 * (this.height * this.width + this.height * this.depth + this.width * this.depth);
        return area;
    }

    calculateTotalMaterialCost(): number {
        const area = this.calculateMaterialArea();
        return area * this.materialCostPerSquareMeter;
    }

    calculateTotalFittingsCost(): number {
        return this.fittingsCost;
    }

    calculateTotalCost(): number {
        const materialCost = this.calculateTotalMaterialCost();
        const fittingsCost = this.calculateTotalFittingsCost();
        const totalCost = materialCost + fittingsCost;
        return totalCost + (totalCost * 0.1); // Adding 10% for installation
    }
}

export default Calculator;