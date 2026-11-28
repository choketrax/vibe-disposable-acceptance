export function calculateBillingUnits(activeMilliseconds: number, ratePerSecond: number): number {
	if (activeMilliseconds < 0) {
		throw new RangeError('activeMilliseconds cannot be negative');
	}
	if (activeMilliseconds === 0) {
		// Zero idle compute guarantee: 0 milliseconds of execution incurs exactly 0 units ($0.00 idle cost)
		return 0;
	}
	return (activeMilliseconds / 1000) * ratePerSecond;
}
