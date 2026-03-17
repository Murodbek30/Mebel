# Wardrobe Calculator

## Overview
The Wardrobe Calculator is a TypeScript application designed to help users calculate the material requirements and costs for building a wardrobe based on specified dimensions and material types. It takes into account the height, width, and depth of the wardrobe, as well as the necessary fittings.

## Features
- Calculate the volume of the wardrobe.
- Determine the total area of materials required (ЛДСП/МДФ).
- Include costs for fittings such as drawers and rods.
- Automatically add a 10% margin for installation.

## Project Structure
```
wardrobe-calculator
├── src
│   ├── index.ts          # Entry point of the application
│   ├── calculator.ts     # Contains the Calculator class for calculations
│   ├── materials.ts      # Defines materials and their properties
│   ├── fittings.ts       # Defines fittings and their costs
│   ├── utils
│   │   └── helpers.ts    # Utility functions for calculations
│   └── types
│       └── index.ts      # Type definitions used throughout the project
├── test
│   └── calculator.test.ts # Unit tests for the Calculator class
├── package.json           # npm configuration file
├── tsconfig.json          # TypeScript configuration file
├── .gitignore             # Files and directories to ignore in version control
└── README.md              # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd wardrobe-calculator
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage
1. Run the application:
   ```
   npm start
   ```
2. Follow the prompts to enter the wardrobe dimensions and select materials and fittings.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.