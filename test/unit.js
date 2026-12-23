const assert = require("node:assert/strict");
const path = require("path");
const { tests } = require("@iobroker/testing");
const { ensureInterruptionsAllowed } = require("../src/lib/deviceDefaults.ts");

// Run unit tests - See https://github.com/ioBroker/testing for a detailed explanation and further options
tests.unit(path.join(__dirname, ".."), {
    defineAdditionalTests() {
        describe("ensureInterruptionsAllowed", () => {
            it("sets missing values to false", () => {
                const device = {};

                assert.equal(ensureInterruptionsAllowed(device), true);
                assert.equal(device.InterruptionsAllowed, false);
            });

            it("preserves explicit boolean values", () => {
                for (const value of [true, false]) {
                    const device = { InterruptionsAllowed: value };

                    assert.equal(ensureInterruptionsAllowed(device), false);
                    assert.equal(device.InterruptionsAllowed, value);
                }
            });

            it("defaults non-boolean values to false", () => {
                const device = { InterruptionsAllowed: "true" };

                assert.equal(ensureInterruptionsAllowed(device), true);
                assert.equal(device.InterruptionsAllowed, false);
            });
        });
    },
});
