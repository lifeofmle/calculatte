// Price constants
const PRICES = {
    ESPRESSO: 2.00,          // per shot
    MILK: 0.25,              // per 100ml
    NON_DAIRY_SURCHARGE: 0.50
};

// Conversion constants
const CONVERSION = {
    OZ_TO_ML: 29.5735
};

export function calculateLattePrice(espressoShots, milkMl, isNonDairy = false) {
    const milkUnits = milkMl / 100;
    const espressoCost = espressoShots * PRICES.ESPRESSO;
    const milkCost = milkUnits * PRICES.MILK;
    const surcharge = isNonDairy ? PRICES.NON_DAIRY_SURCHARGE : 0;
    return espressoCost + milkCost + surcharge;
}

// Helper function to convert ounces to milliliters
export function ozToMl(oz) {
    return oz * CONVERSION.OZ_TO_ML;
} 