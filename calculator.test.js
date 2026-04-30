import { calculateLattePrice, ozToMl } from './calculator.js';

describe('Latte Price Calculator', () => {
    test('calculates price for basic latte', () => {
        // 2 shots × $2.00 + 240ml / 100 × $0.25 = $4.60
        expect(calculateLattePrice(2, 240)).toBe(4.60);
    });

    test('handles zero values', () => {
        expect(calculateLattePrice(0, 0)).toBe(0);
    });

    test('handles decimal values', () => {
        // 1.5 shots × $2.00 + 150ml / 100 × $0.25 = $3.375
        expect(calculateLattePrice(1.5, 150)).toBe(3.375);
    });

    test('applies $0.50 surcharge for non-dairy milk', () => {
        expect(calculateLattePrice(2, 240, true)).toBe(5.10);
    });

    test('no surcharge for regular milk by default', () => {
        expect(calculateLattePrice(2, 240)).toBe(4.60);
    });
});

describe('Unit Conversion', () => {
    test('converts ounces to milliliters', () => {
        expect(ozToMl(8)).toBeCloseTo(236.588, 3);
    });

    test('handles zero ounces', () => {
        expect(ozToMl(0)).toBe(0);
    });
}); 