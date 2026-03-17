import { Calculator } from '../src/calculator';
import { Material } from '../src/types';

describe('Calculator', () => {
    let calculator: Calculator;

    beforeEach(() => {
        calculator = new Calculator();
    });

    test('should calculate the volume of the wardrobe', () => {
        const height = 200;
        const width = 100;
        const depth = 50;
        const expectedVolume = height * width * depth;

        const volume = calculator.calculateVolume(height, width, depth);
        expect(volume).toBe(expectedVolume);
    });

    test('should calculate the total material area for ЛДСП', () => {
        const height = 200;
        const width = 100;
        const depth = 50;
        const material: Material = 'ЛДСП';
        const area = calculator.calculateMaterialArea(height, width, depth, material);

        const expectedArea = (2 * (height * width + height * depth + width * depth)) * 1.1; // including 10% for installation
        expect(area).toBeCloseTo(expectedArea);
    });

    test('should calculate the total material area for МДФ', () => {
        const height = 200;
        const width = 100;
        const depth = 50;
        const material: Material = 'МДФ';
        const area = calculator.calculateMaterialArea(height, width, depth, material);

        const expectedArea = (2 * (height * width + height * depth + width * depth)) * 1.1; // including 10% for installation
        expect(area).toBeCloseTo(expectedArea);
    });

    test('should calculate the total cost including fittings', () => {
        const height = 200;
        const width = 100;
        const depth = 50;
        const material: Material = 'ЛДСП';
        const fittingsCost = 100; // example cost for fittings
        const totalCost = calculator.calculateTotalCost(height, width, depth, material, fittingsCost);

        const expectedArea = (2 * (height * width + height * depth + width * depth)) * 1.1; // including 10% for installation
        const materialCost = expectedArea * 500; // example cost per square meter
        const expectedTotalCost = materialCost + fittingsCost;

        expect(totalCost).toBeCloseTo(expectedTotalCost);
    });
});