export function ensureInterruptionsAllowed(device: { InterruptionsAllowed?: unknown }): boolean {
    if (typeof device.InterruptionsAllowed === 'boolean') {
        return false;
    }

    device.InterruptionsAllowed = false;
    return true;
}
