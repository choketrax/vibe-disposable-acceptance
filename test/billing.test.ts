import { describe, expect, it } from 'bun:test';
import { calculateBillingUnits } from '../src/billing';

describe('Zero Idle Compute Billing Engine', () => {
	it('calculates compute units correctly for positive execution duration', () => {
		expect(calculateBillingUnits(5000, 0.00001)).toBe(0.00005);
	});
	it('returns zero compute units on zero idle execution duration ($0.00 idle cost)', () => {
		expect(calculateBillingUnits(0, 0.00001)).toBe(0);
	});
	it('throws RangeError on negative execution duration', () => {
		expect(() => calculateBillingUnits(-500, 0.00001)).toThrow('activeMilliseconds cannot be negative');
	});
	it('throws RangeError on NaN execution duration', () => {
		expect(() => calculateBillingUnits(Number.NaN, 0.00001)).toThrow('activeMilliseconds must be finite');
	});
});
