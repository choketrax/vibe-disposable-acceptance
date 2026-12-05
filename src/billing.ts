export function calculateBillingUnits(activeMilliseconds: number, ratePerSecond: number): number {
	if (!Number.isFinite(activeMilliseconds)) {
		throw new RangeError('activeMilliseconds must be finite');
	}
	if (activeMilliseconds < 0) {
		throw new RangeError('activeMilliseconds cannot be negative');
	}
	if (activeMilliseconds === 0) {
		return 0;
	}
	return (activeMilliseconds / 1000) * ratePerSecond;
}
