export const fittings = {
    drawer: {
        cost: 50, // Cost for one drawer
        dimensions: {
            height: 15,
            width: 60,
            depth: 50
        }
    },
    rod: {
        cost: 30, // Cost for one rod
        length: 100 // Length of the rod in cm
    },
    installation: 0.1 // 10% of total cost for installation
};

export const calculateFittingsCost = (numDrawers: number, numRods: number): number => {
    const drawerCost = fittings.drawer.cost * numDrawers;
    const rodCost = fittings.rod.cost * numRods;
    const totalCost = drawerCost + rodCost;
    const installationCost = totalCost * fittings.installation;
    return totalCost + installationCost;
};