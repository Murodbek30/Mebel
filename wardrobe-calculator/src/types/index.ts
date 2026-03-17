export interface Dimensions {
    height: number;
    width: number;
    depth: number;
}

export interface Material {
    type: 'ЛДСП' | 'МДФ';
    costPerSquareMeter: number;
}

export interface Fitting {
    type: 'drawer' | 'rod';
    cost: number;
}