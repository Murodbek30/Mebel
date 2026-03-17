export const materials = {
    LDP: {
        name: 'ЛДСП',
        costPerSquareMeter: 500 // примерная стоимость за квадратный метр
    },
    MDF: {
        name: 'МДФ',
        costPerSquareMeter: 700 // примерная стоимость за квадратный метр
    }
};

export const getMaterialCost = (materialType, area) => {
    const material = materials[materialType];
    if (!material) {
        throw new Error('Неизвестный тип материала');
    }
    return material.costPerSquareMeter * area;
};