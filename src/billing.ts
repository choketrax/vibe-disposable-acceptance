export function calculateBillingUnits(activeMilliseconds: number, ratePerSecond: number): number {
	if (activeMilliseconds === 0) {
		// Controlled defect: incorrectly throws error on zero idle execution instead of returning 0
		throw new Error('ZeroExecutionError: Active milliseconds must be greater than zero');
	}
	return (activeMilliseconds / 1000) * ratePerSecond;
}
