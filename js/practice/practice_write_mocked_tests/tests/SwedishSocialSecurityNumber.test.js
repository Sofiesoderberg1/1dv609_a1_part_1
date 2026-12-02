import { SwedishSocialSecurityNumber } from '../src/correct/SwedishSocialSecurityNumber.js';
import { jest } from '@jest/globals';

// These tests isolate SwedishSocialSecurityNumber from the real SSNHelper.
describe('SwedishSocialSecurityNumber', () => {
    const mockHelper = {
        isCorrectLength: jest.fn(),
        isCorrectFormat: jest.fn(),
        isValidMonth: jest.fn(),
        isValidDay: jest.fn(),
        luhnisCorrect: jest.fn()
    };

    beforeEach(() => {
        jest.clearAllMocks();
        mockHelper.isCorrectLength.mockReturnValue(true);
        mockHelper.isCorrectFormat.mockReturnValue(true);
        mockHelper.isValidMonth.mockReturnValue(true);
        mockHelper.isValidDay.mockReturnValue(true);
        mockHelper.luhnisCorrect.mockReturnValue(true);
    });

    test('returns the correct year', () => {
        const ssn = new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(ssn.getYear()).toBe('90');
    });

    test('returns the correct month', () => {
        const ssn = new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(ssn.getMonth()).toBe('01');
    });

    test('returns the correct day', () => {
        const ssn = new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(ssn.getDay()).toBe('01');
    });

    test('returns the correct serial number', () => {
        const ssn = new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(ssn.getSerialNumber()).toBe('1234');
    });

    test('trims whitespace before storing the SSN', () => {
        const ssn = new SwedishSocialSecurityNumber(' 900101-1234 ', mockHelper);
        expect(ssn.getYear()).toBe('90');
    });

    test('throws when the length helper rejects the SSN', () => {
        mockHelper.isCorrectLength.mockReturnValue(false);
        expect(() => new SwedishSocialSecurityNumber('900101-1234', mockHelper))
            .toThrow('To short, must be 11 characters');
    });

    test('throws when the format helper rejects the SSN', () => {
        mockHelper.isCorrectFormat.mockReturnValue(false);
        expect(() => new SwedishSocialSecurityNumber('900101-1234', mockHelper))
            .toThrow('Incorrect format, must be: YYMMDD-XXXX');
    });

    test('throws when the month helper rejects the month', () => {
        mockHelper.isValidMonth.mockReturnValue(false);
        expect(() => new SwedishSocialSecurityNumber('900101-1234', mockHelper))
            .toThrow('Invalid month in SSN');
    });

    test('throws when the day helper rejects the day', () => {
        mockHelper.isValidDay.mockReturnValue(false);
        expect(() => new SwedishSocialSecurityNumber('900101-1234', mockHelper))
            .toThrow('Invalid day in SSN');
    });

    test('throws when the Luhn helper rejects the SSN', () => {
        mockHelper.luhnisCorrect.mockReturnValue(false);
        expect(() => new SwedishSocialSecurityNumber('900101-1234', mockHelper))
            .toThrow("Invalid SSN according to Luhn's algorithm");
    });

    test('calls the length helper exactly once', () => {
        new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(mockHelper.isCorrectLength).toHaveBeenCalledTimes(1);
    });

    test('passes the trimmed SSN to the length helper', () => {
        new SwedishSocialSecurityNumber(' 900101-1234 ', mockHelper);
        expect(mockHelper.isCorrectLength).toHaveBeenCalledWith('900101-1234');
    });

    test('passes the trimmed SSN to the format helper', () => {
        new SwedishSocialSecurityNumber(' 900101-1234 ', mockHelper);
        expect(mockHelper.isCorrectFormat).toHaveBeenCalledWith('900101-1234');
    });

    test('passes the month to the month helper', () => {
        new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(mockHelper.isValidMonth).toHaveBeenCalledWith('01');
    });

    test('passes the day to the day helper', () => {
        new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(mockHelper.isValidDay).toHaveBeenCalledWith('01');
    });

    test('passes the trimmed SSN to the Luhn helper', () => {
        new SwedishSocialSecurityNumber(' 900101-1234 ', mockHelper);
        expect(mockHelper.luhnisCorrect).toHaveBeenCalledWith('900101-1234');
    });

    test('calls the Luhn helper exactly once', () => {
        new SwedishSocialSecurityNumber('900101-1234', mockHelper);
        expect(mockHelper.luhnisCorrect).toHaveBeenCalledTimes(1);
    });
});
