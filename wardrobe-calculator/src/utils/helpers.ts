export function calculateMaterialArea(height: number, width: number, depth: number): number {
    const area = 2 * (height * width + height * depth + width * depth);
    return area;
}

export function calculateFittingsCost(drawerCount: number, rodCount: number, drawerCost: number, rodCost: number): number {
    const totalCost = (drawerCount * drawerCost) + (rodCount * rodCost);
    return totalCost;
}

export function addPercentage(value: number, percentage: number): number {
    return value + (value * (percentage / 100));
}