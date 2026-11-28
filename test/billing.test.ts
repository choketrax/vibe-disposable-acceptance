import { describe, expect, it } from 'bun:test';
import { calculateBillingUnits } from '../src/billing';

describe('Zero Idle Compute Billing Engine', () => {
	it('calculates compute units correctly for positive execution duration', () => {
		const units = calculateBillingUnits(5000, 0.00001);
		expect(units).toBe(0.00005);
	});

	it('returns zero compute units on zero idle execution duration ($0.00 idle cost)', () => {
		const units = calculateBillingUnits(0, 0.00001);
		expect(units).toBe(0);
	});
});
