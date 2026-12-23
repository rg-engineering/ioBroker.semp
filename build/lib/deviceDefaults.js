"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureInterruptionsAllowed = ensureInterruptionsAllowed;
function ensureInterruptionsAllowed(device) {
    if (typeof device.InterruptionsAllowed === 'boolean') {
        return false;
    }
    device.InterruptionsAllowed = false;
    return true;
}
//# sourceMappingURL=deviceDefaults.js.map