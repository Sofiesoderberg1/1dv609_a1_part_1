import { SSNHelper } from '../src/correct/SSNHelper.js';

describe('SSNHelper', () => {
    let helper;

    beforeEach(() => {
        helper = new SSNHelper();
    });

    test('accepts an SSN with exactly 11 characters', () => {
        expect(helper.isCorrectLength('900101-1234')).toBe(true);
    });

    test('rejects an SSN that is too short', () => {
        expect(helper.isCorrectLength('12345')).toBe(false);
    });

    test('rejects an SSN that is longer than 11 characters', () => {
        expect(helper.isCorrectLength('900101-12345')).toBe(false);
    });

    test('accepts the expected YYMMDD-XXXX format', () => {
        expect(helper.isCorrectFormat('900101-1234')).toBe(true);
    });

    test('rejects an SSN without a hyphen', () => {
        expect(helper.isCorrectFormat('9001011234')).toBe(false);
    });

    test('accepts a valid month', () => {
        expect(helper.isValidMonth('05')).toBe(true);
    });

    test('rejects a month greater than 12', () => {
        expect(helper.isValidMonth('13')).toBe(false);
    });

    test('rejects month zero', () => {
        expect(helper.isValidMonth('00')).toBe(false);
    });

    test('accepts a valid day', () => {
        expect(helper.isValidDay('15')).toBe(true);
    });

    test('accepts day 31', () => {
        expect(helper.isValidDay('31')).toBe(true);
    });

    test('rejects day 32', () => {
        expect(helper.isValidDay('32')).toBe(false);
    });

    test('rejects day zero', () => {
        expect(helper.isValidDay('00')).toBe(false);
    });

    test('accepts a valid Luhn checksum', () => {
        expect(helper.luhnisCorrect('900101-1239')).toBe(true);
    });

    test('rejects an incorrect Luhn checksum', () => {
        expect(helper.luhnisCorrect('900101-1238')).toBe(false);
    });
});
