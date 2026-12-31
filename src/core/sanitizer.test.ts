/**
 * Tests for the sanitizer module.
 */

import { describe, expect, it } from 'vitest';

import { sanitize } from './sanitizer.js';

describe('sanitize', () => {
  describe('OpenAI API keys', () => {
    it('redacts OpenAI API keys (sk-*)', () => {
      const input =
        'Use key sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_OPENAI_KEY]');
      expect(text).not.toContain('sk-abc123');
      expect(redacted).toBe(1);
    });

    it('redacts OpenAI keys at start of text', () => {
      const input =
        'sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234 is my key';
      const { text } = sanitize(input);

      expect(text.startsWith('[REDACTED_OPENAI_KEY]')).toBe(true);
    });

    it('redacts OpenAI keys at end of text', () => {
      const input =
        'My key is sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234';
      const { text } = sanitize(input);

      expect(text.endsWith('[REDACTED_OPENAI_KEY]')).toBe(true);
    });

    it('redacts multiple OpenAI keys', () => {
      const input =
        'Key1: sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234 Key2: sk-xyz789abc123def456ghi789jkl012mno345pqr678stu901';
      const { redacted } = sanitize(input);

      expect(redacted).toBe(2);
    });
  });

  describe('Anthropic API keys', () => {
    it('redacts Anthropic API keys (sk-ant-*)', () => {
      const input =
        'Key: sk-ant-api03-abc123def456ghi789jkl012mno345pqr678-xyz789';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_ANTHROPIC_KEY]');
      expect(text).not.toContain('sk-ant-api03');
      expect(redacted).toBe(1);
    });

    it('handles Anthropic keys with hyphens', () => {
      const input = 'sk-ant-api03-abc123-xyz789-def456-ghi789';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_ANTHROPIC_KEY]');
    });
  });

  describe('AWS credentials', () => {
    it('redacts AWS access keys (AKIA*)', () => {
      const input = 'AWS key: AKIAIOSFODNN7EXAMPLE';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_AWS_KEY]');
      expect(text).not.toContain('AKIAIOSFODNN7EXAMPLE');
      expect(redacted).toBe(1);
    });

    it('redacts AWS keys in different contexts', () => {
      const input = 'export AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_AWS_KEY]');
    });
  });

  describe('Bearer tokens', () => {
    it('redacts Bearer tokens', () => {
      const input =
        'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('Bearer [REDACTED_TOKEN]');
      expect(text).not.toContain('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
      expect(redacted).toBe(1);
    });

    it('handles case-insensitive Bearer', () => {
      const input = 'bearer abc123def456ghi789jkl012mno345pqr678';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_TOKEN]');
    });

    it('handles BEARER in uppercase', () => {
      const input = 'BEARER abc123def456ghi789jkl012mno345pqr678';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_TOKEN]');
    });

    it('handles "Bearer token:" format', () => {
      const input = 'Bearer token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';
      const { text } = sanitize(input);

      expect(text).toContain('Bearer [REDACTED_TOKEN]');
      expect(text).not.toContain('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9');
    });

    it('handles "Bearer:" format', () => {
      const input =
        'Authorization: Bearer: abc123def456ghi789jkl012mno345pqr678';
      const { text } = sanitize(input);

      expect(text).toContain('Bearer [REDACTED_TOKEN]');
    });

    it('redacts a whole base64 token with + / and = padding', () => {
      const input =
        'Authorization: Bearer abcdefghijklmnopqrstuvwx+yz/0123456789==';
      const { text, redacted } = sanitize(input);

      expect(text).toBe('Authorization: Bearer [REDACTED_TOKEN]');
      expect(redacted).toBe(1);
    });

    it('redacts a token whose first 20 characters are followed by +', () => {
      const input = 'Bearer ABCDEFGHIJKLMNOPQRST+leakedTail/more= trailing';
      const { text } = sanitize(input);

      expect(text).toBe('Bearer [REDACTED_TOKEN] trailing');
    });

    it('redacts a whole token containing ~', () => {
      const input =
        'curl -H "Authorization: Bearer abc123def456~ghi789jkl012~mno"';
      const { text } = sanitize(input);

      expect(text).toBe('curl -H "Authorization: Bearer [REDACTED_TOKEN]"');
    });
  });

  describe('URL credentials', () => {
    it('redacts credentials in URLs (https://user:pass@host)', () => {
      const input =
        'Connect to https://username:password123@api.example.com/endpoint';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_URL_CREDENTIAL]');
      expect(text).not.toContain('username:password123');
      expect(redacted).toBe(1);
    });

    it('redacts user-only credentials in URLs', () => {
      const input = 'http://user@api.example.com';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_URL_CREDENTIAL]');
      expect(text).not.toContain('user@');
    });

    it('handles multiple URL credentials', () => {
      const input =
        'https://user1:pass1@api1.com and https://user2:pass2@api2.com';
      const { redacted } = sanitize(input);

      expect(redacted).toBe(2);
    });
  });

  describe('Email addresses', () => {
    it('redacts email addresses', () => {
      const input = 'Contact user@example.com for help';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_EMAIL]');
      expect(text).not.toContain('user@example.com');
      expect(redacted).toBe(1);
    });

    it('redacts emails with plus signs', () => {
      const input = 'Email: user+tag@example.com';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_EMAIL]');
    });

    it('redacts emails with dots', () => {
      const input = 'Send to john.doe@company.co.uk';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_EMAIL]');
    });

    it('redacts multiple email addresses', () => {
      const input = 'Contact user1@example.com or user2@test.com';
      const { redacted } = sanitize(input);

      expect(redacted).toBe(2);
    });
  });

  describe('PEM private keys', () => {
    it('redacts PEM private keys', () => {
      const input = `-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA1234567890abcdefghijklmnopqrstuvwxyz
ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abcdefghijklmn
-----END RSA PRIVATE KEY-----`;
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_PEM_KEY]');
      expect(text).not.toContain('BEGIN RSA PRIVATE KEY');
      expect(redacted).toBe(1);
    });

    it('redacts EC private keys', () => {
      const input = `-----BEGIN EC PRIVATE KEY-----
MHcCAQEEI1234567890abcdefghijklmnopqrstuvwxyzABCD
-----END EC PRIVATE KEY-----`;
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_PEM_KEY]');
    });

    it('redacts OPENSSH private keys', () => {
      const input = `-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAlwAAAAdzc2gtcn
-----END OPENSSH PRIVATE KEY-----`;
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_PEM_KEY]');
    });
  });

  describe('Multiple secret types', () => {
    it('redacts multiple different secret types', () => {
      const input =
        'Key: sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234 Email: user@example.com AWS: AKIAIOSFODNN7EXAMPLE';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_OPENAI_KEY]');
      expect(text).toContain('[REDACTED_EMAIL]');
      expect(text).toContain('[REDACTED_AWS_KEY]');
      expect(redacted).toBe(3);
    });

    it('handles complex text with multiple secrets', () => {
      const input = `Use API key sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234
Contact admin@company.com
Bearer token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ
Connect to https://user:pass@api.example.com`;
      const { redacted } = sanitize(input);

      expect(redacted).toBe(4);
    });
  });

  describe('Person names', () => {
    it('redacts names after greetings', () => {
      const input = 'Hi John, how are you?';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_NAME]');
      expect(text).not.toContain('John');
      expect(redacted).toBe(1);
    });

    it('redacts names after "Hello"', () => {
      const input = 'Hello Mary, nice to meet you';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_NAME]');
      expect(text).not.toContain('Mary');
    });

    it('redacts names after "Hey"', () => {
      const input = 'Hey Sarah, can you help?';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_NAME]');
    });

    it('redacts names after "Dear"', () => {
      const input = 'Dear Michael, thank you for your email';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_NAME]');
    });

    it('redacts full names', () => {
      const input = 'Hi John Smith, welcome!';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_NAME]');
    });

    it('does not redact common words after greetings', () => {
      const input = 'Hi there, how are you?';
      const { text, redacted } = sanitize(input);

      expect(text).not.toContain('[REDACTED_NAME]');
      expect(redacted).toBe(0);
    });
  });

  describe('Phone numbers', () => {
    it('redacts phone numbers with parentheses', () => {
      const input = 'Call me at (555) 123-4567';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_PHONE]');
      expect(text).not.toContain('555');
      expect(redacted).toBe(1);
    });

    it('redacts phone numbers with dashes', () => {
      const input = 'My number is 555-123-4567';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_PHONE]');
    });

    it('redacts phone numbers with dots', () => {
      const input = 'Contact: 555.123.4567';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_PHONE]');
    });

    it('redacts phone numbers without separators', () => {
      const input = 'Phone: 5551234567';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_PHONE]');
    });

    it('redacts phone numbers with country code', () => {
      const input = 'Call +1 555 123 4567 or 1-555-123-4567';
      const { redacted } = sanitize(input);

      expect(redacted).toBe(2);
    });

    it.each([
      ['+34 612 345 678'],
      ['+44 7700 900123'],
      ['phone +34 612 345 678'],
      ['+34.612.345.678'],
      ['+34-612-345-678'],
      ['+49 30 1234 5678'],
    ])('redacts the grouped international number in %s', (input) => {
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_PHONE]');
      expect(text).not.toMatch(/[0-9]/);
      expect(redacted).toBe(1);
    });

    it('keeps the text around a grouped international number', () => {
      const { text } = sanitize('Call +44 7700 900123 tomorrow.');

      expect(text).toBe('Call [REDACTED_PHONE] tomorrow.');
    });

    it.each([
      ['1700000000123'],
      ['612 345 678'],
      ['build 20261119 took 345 678 ms'],
      ['version 1.2.3'],
    ])('leaves %s untouched without a + prefix or a label', (input) => {
      const { text, redacted } = sanitize(input);

      expect(text).toBe(input);
      expect(redacted).toBe(0);
    });
  });

  describe('Credit cards', () => {
    it('redacts Visa cards', () => {
      const input = 'Card: 4111 1111 1111 1111';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_CREDIT_CARD]');
      expect(text).not.toContain('4111');
      expect(redacted).toBe(1);
    });

    it('redacts Mastercard', () => {
      const input = 'Mastercard: 5555 5555 5555 4444';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_CREDIT_CARD]');
    });

    it('redacts Amex', () => {
      const input = 'Amex: 3782 822463 10005';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_CREDIT_CARD]');
    });

    it('redacts credit cards with dashes', () => {
      const input = 'Card: 4111-1111-1111-1111';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_CREDIT_CARD]');
    });

    it('redacts credit cards without separators', () => {
      const input = 'Card: 4111111111111111';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_CREDIT_CARD]');
    });
  });

  describe('IBAN bank account numbers', () => {
    it.each(['ES9121000418450200051332', 'GB82WEST12345698765432'])(
      'redacts compact IBAN %s',
      (iban) => {
        const { text, redacted } = sanitize(`Transfer to ${iban} today`);

        expect(text).toBe('Transfer to [REDACTED_IBAN] today');
        expect(redacted).toBe(1);
      },
    );

    it.each(['ES91 2100 0418 4502 0005 1332', 'DE89 3704 0044 0532 0130 00'])(
      'redacts IBAN grouped in fours %s',
      (iban) => {
        const { text, redacted } = sanitize(`IBAN: ${iban}.`);

        expect(text).toBe('IBAN: [REDACTED_IBAN].');
        expect(redacted).toBe(1);
      },
    );

    it.each([
      'ES9221000418450200051332',
      'GB83WEST12345698765432',
      'DE89 3704 0044 0532 0130 01',
    ])('leaves %s untouched when the mod-97 checksum fails', (candidate) => {
      const input = `Reference ${candidate} here`;
      const { text } = sanitize(input);

      expect(text).not.toContain('[REDACTED_IBAN]');
    });
  });

  describe('Social Security Numbers', () => {
    it('redacts SSN with dashes', () => {
      const input = 'SSN: 123-45-6789';
      const { text, redacted } = sanitize(input);

      expect(text).toContain('[REDACTED_SSN]');
      expect(text).not.toContain('123-45-6789');
      expect(redacted).toBe(1);
    });

    it('redacts SSN with spaces', () => {
      const input = 'SSN: 123 45 6789';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_SSN]');
    });

    it('redacts SSN without separators', () => {
      const input = 'SSN: 123456789';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_SSN]');
    });

    it('does not redact invalid SSN patterns', () => {
      // Invalid: starts with 000, 666, or 900-999
      const input = 'Invalid: 000-12-3456 or 666-12-3456';
      const { text, redacted } = sanitize(input);

      // Should not match invalid patterns
      expect(text).toBe(input);
      expect(redacted).toBe(0);
    });
  });

  describe('National ID numbers', () => {
    describe('Spanish DNI', () => {
      it('redacts Spanish DNI', () => {
        const input = 'DNI: 12345678Z';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_SPANISH_DNI]');
        expect(text).not.toContain('12345678Z');
        expect(redacted).toBe(1);
      });

      it('redacts Spanish DNI in lowercase', () => {
        const input = 'dni: 87654321a';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_SPANISH_DNI]');
      });
    });

    describe('Spanish NIE', () => {
      it('redacts Spanish NIE', () => {
        const input = 'NIE: X1234567L';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_SPANISH_NIE]');
        expect(text).not.toContain('X1234567L');
        expect(redacted).toBe(1);
      });

      it('redacts NIE with Y prefix', () => {
        const input = 'NIE: Y9876543M';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_SPANISH_NIE]');
      });
    });

    describe('Mexican CURP', () => {
      it('redacts Mexican CURP', () => {
        const input = 'CURP: GARC800101HDFRRS09';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_MEXICAN_CURP]');
        expect(text).not.toContain('GARC800101HDFRRS09');
        expect(redacted).toBe(1);
      });
    });

    describe('Brazilian CPF', () => {
      it('redacts Brazilian CPF with dots and dash', () => {
        const input = 'CPF: 123.456.789-00';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_BRAZILIAN_CPF]');
        expect(text).not.toContain('123.456.789-00');
        expect(redacted).toBe(1);
      });

      it('redacts Brazilian CPF without separators', () => {
        const input = 'CPF: 12345678900';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_BRAZILIAN_CPF]');
      });
    });

    describe('UK NINO', () => {
      it('redacts UK NINO without spaces', () => {
        const input = 'NINO: AB123456C';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_UK_NINO]');
        expect(text).not.toContain('AB123456C');
        expect(redacted).toBe(1);
      });

      it('redacts UK NINO with spaces', () => {
        const input = 'NINO: AB 12 34 56 C';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_UK_NINO]');
      });
    });

    describe('Chilean RUN', () => {
      it('redacts Chilean RUN with dash', () => {
        const input = 'RUN: 12345678-9';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_CHILEAN_RUN]');
        expect(text).not.toContain('12345678-9');
        expect(redacted).toBe(1);
      });

      it('redacts Chilean RUN with K', () => {
        const input = 'RUN: 1234567-K';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_CHILEAN_RUN]');
      });

      it('redacts Chilean RUN without dash', () => {
        const input = 'RUN: 123456789';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_CHILEAN_RUN]');
      });
    });

    describe('Argentine DNI', () => {
      it('redacts Argentine DNI when prefixed with DNI', () => {
        const input = 'DNI: 12345678';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_ARGENTINE_DNI]');
        expect(redacted).toBe(1);
      });

      it('redacts Argentine DNI with lowercase dni', () => {
        const input = 'dni 87654321';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_ARGENTINE_DNI]');
      });
    });
  });

  describe('Network identifiers', () => {
    describe('IPv4 addresses', () => {
      it('redacts IPv4 addresses', () => {
        const input = 'Server IP: 192.168.1.100';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_IPV4]');
        expect(text).not.toContain('192.168.1.100');
        expect(redacted).toBe(1);
      });

      it('does not redact localhost', () => {
        const input = 'Local: 127.0.0.1';
        const { text, redacted } = sanitize(input);

        expect(text).not.toContain('[REDACTED_IPV4]');
        expect(redacted).toBe(0);
      });
    });

    describe('IPv6 addresses', () => {
      it('redacts IPv6 addresses', () => {
        const input = 'IPv6: 2001:0db8:85a3:0000:0000:8a2e:0370:7334';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_IPV6]');
        expect(redacted).toBe(1);
      });

      it('does not redact localhost IPv6', () => {
        const input = 'Local: ::1';
        const { text, redacted } = sanitize(input);

        expect(text).not.toContain('[REDACTED_IPV6]');
        expect(redacted).toBe(0);
      });
    });

    describe('MAC addresses', () => {
      it('redacts MAC addresses with colons', () => {
        const input = 'MAC: 00:1B:44:11:3A:B7';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_MAC_ADDRESS]');
        expect(text).not.toContain('00:1B:44:11:3A:B7');
        expect(redacted).toBe(1);
      });

      it('redacts MAC addresses with dashes', () => {
        const input = 'MAC: 00-1B-44-11-3A-B7';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_MAC_ADDRESS]');
      });
    });
  });

  describe('Document numbers', () => {
    describe('Passport numbers', () => {
      it('redacts passport numbers', () => {
        const input = 'Passport: AB123456';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_PASSPORT]');
        expect(redacted).toBe(1);
      });

      it('redacts passport in Spanish', () => {
        const input = 'Pasaporte: 123456789';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_PASSPORT]');
      });
    });

    describe('Driver license numbers', () => {
      it('redacts driver license numbers', () => {
        const input = 'Driver License: D123456789';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_DRIVER_LICENSE]');
        expect(redacted).toBe(1);
      });

      it('redacts DL abbreviation', () => {
        const input = 'DL: D123456789';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_DRIVER_LICENSE]');
      });

      it('redacts driver license in Spanish', () => {
        const input = 'Licencia de conducir: ABC123456';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_DRIVER_LICENSE]');
      });
    });
  });

  describe('Location and personal data', () => {
    describe('Addresses', () => {
      it('redacts US ZIP codes', () => {
        const input = 'ZIP: 12345';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_ZIP_CODE]');
        expect(redacted).toBe(1);
      });

      it('redacts US ZIP+4 codes', () => {
        const input = 'ZIP: 12345-6789';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_ZIP_CODE]');
      });

      it('redacts UK postcodes', () => {
        const input = 'Postcode: SW1A 1AA';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_POSTCODE]');
      });

      it('redacts Canadian postal codes', () => {
        const input = 'Postal: K1A 0B1';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_POSTAL_CODE]');
      });
    });

    describe('Birth dates', () => {
      it('redacts birth dates with DOB prefix', () => {
        const input = 'DOB: 01/15/1990';
        const { text, redacted } = sanitize(input);

        expect(text).toContain('[REDACTED_BIRTH_DATE]');
        expect(redacted).toBe(1);
      });

      it('redacts birth dates with date of birth', () => {
        const input = 'Date of birth: 15-01-1990';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_BIRTH_DATE]');
      });

      it('redacts birth dates in Spanish', () => {
        const input = 'Fecha de nacimiento: 01.15.1990';
        const { text } = sanitize(input);

        expect(text).toContain('[REDACTED_BIRTH_DATE]');
      });
    });
  });

  describe('Edge cases', () => {
    it('returns original text when no secrets found', () => {
      const input = 'Regular text without any secrets or sensitive information';
      const { text, redacted } = sanitize(input);

      expect(text).toBe(input);
      expect(redacted).toBe(0);
    });

    it('handles empty string', () => {
      const { text, redacted } = sanitize('');

      expect(text).toBe('');
      expect(redacted).toBe(0);
    });

    it('handles whitespace-only text', () => {
      const { text, redacted } = sanitize('   \n\t  ');

      expect(text).toBe('   \n\t  ');
      expect(redacted).toBe(0);
    });

    it('preserves non-secret text around secrets', () => {
      const input =
        'Before sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234 after';
      const { text } = sanitize(input);

      expect(text).toContain('Before');
      expect(text).toContain('after');
      expect(text).toContain('[REDACTED_OPENAI_KEY]');
    });

    it('does not redact false positives (short sk- strings)', () => {
      const input = 'sk-123 is too short to be a key';
      const { text, redacted } = sanitize(input);

      // Should not redact (needs at least 48 chars after sk-)
      expect(text).toBe(input);
      expect(redacted).toBe(0);
    });

    it('handles secrets in code blocks', () => {
      const input =
        '```\nconst key = "sk-abc123def456ghi789jkl012mno345pqr678stu901vwx234";\n```';
      const { text } = sanitize(input);

      expect(text).toContain('[REDACTED_OPENAI_KEY]');
    });
  });
});

describe('provider tokens and secret assignments', () => {
  it('redacts GitHub, Slack, Google, Stripe and JWT tokens', () => {
    const input = [
      `ghp_${'a1B2c3'.repeat(6)}`,
      'xoxb-1234567890-abcdefghij',
      `AIza${'a1B2c3D4e5'.repeat(3)}Zx9Yw`,
      `sk_live_${'abcd1234'.repeat(3)}`,
      'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.abcDEF123456',
    ].join(' ');
    const { text } = sanitize(input);
    expect(text).toContain('[REDACTED_GITHUB_TOKEN]');
    expect(text).toContain('[REDACTED_SLACK_TOKEN]');
    expect(text).toContain('[REDACTED_GOOGLE_KEY]');
    expect(text).toContain('[REDACTED_STRIPE_KEY]');
    expect(text).toContain('[REDACTED_JWT]');
  });

  it.each(['-', '_'])(
    'redacts Google keys whose last character is %s',
    (lastCharacter) => {
      const key = `AIza${'a1B2c3D4e5'.repeat(3)}Zx9Y${lastCharacter}`;
      const contexts = [key, `${key} next`, `"${key}"`, `'${key}'`];

      for (const input of contexts) {
        const { text } = sanitize(input);
        expect(text).toContain('[REDACTED_GOOGLE_KEY]');
        expect(text).not.toContain('AIza');
      }
    },
  );

  describe('Google OAuth, Stripe webhook and Slack app-level secrets', () => {
    // Built at runtime so this file does not trip GitHub secret scanning.
    const googleClientSecret = [
      'GOCSPX',
      'aB3_xY-9kL2mNp4Q' + 'r_7sTzW8vU6c',
    ].join('-');
    const stripeWebhookSecret = [
      'whsec',
      'aB3xY9kL2mNp4Q' + 'r7sTzW8vU6cD5e',
    ].join('_');
    const slackAppToken = [
      'xapp',
      '1',
      'A0123456789',
      '1234567890123',
      'abcdef0123456789' + 'abcdef0123456789',
    ].join('-');

    it.each([
      [googleClientSecret, '[REDACTED_GOOGLE_CLIENT_SECRET]', 'client'],
      [stripeWebhookSecret, '[REDACTED_STRIPE_WEBHOOK_SECRET]', 'webhook'],
      [slackAppToken, '[REDACTED_SLACK_TOKEN]', 'app'],
    ])('redacts %s bare and after a label', (secret, marker, label) => {
      const contexts = [
        secret,
        `${label} ${secret}`,
        `${label}: ${secret} next`,
        `"${secret}"`,
      ];

      for (const input of contexts) {
        const { text } = sanitize(input);
        expect(text).toContain(marker);
        expect(text).not.toContain(secret.slice(7));
      }
    });
  });

  describe('SendGrid API keys', () => {
    // Built at runtime so this file does not trip GitHub secret scanning.
    const sendGridKey = (keyId: string, secret: string): string =>
      ['SG', keyId, secret].join('.');
    const realisticKey = sendGridKey(
      'aB3_xY-9kL2m' + 'Np4Q-r_7sT',
      'Zx9_Yw-8vU7t' + 'S6rQ5-pO4n_M3lK2jI1hG0fEdCbA-z_',
    );
    const allLetterKey = sendGridKey(
      'abcdefghijklmnopqrstuv',
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq',
    );

    it('builds keys with the 22 and 43 character segments SendGrid uses', () => {
      for (const key of [realisticKey, allLetterKey]) {
        const [, keyId, secret] = key.split('.');
        expect(keyId).toHaveLength(22);
        expect(secret).toHaveLength(43);
      }
    });

    it.each([
      ['a realistic key with _ and -', realisticKey],
      ['an all-letter key', allLetterKey],
    ])('redacts %s whole', (_label, key) => {
      const [, keyId, secret] = key.split('.');
      const { text, redacted } = sanitize(key);
      expect(text).toBe('[REDACTED_SENDGRID_KEY]');
      expect(text).not.toContain(keyId?.slice(0, 8));
      expect(text).not.toContain(secret?.slice(-8));
      expect(redacted).toBeGreaterThan(0);
    });

    it('redacts a key inside surrounding text and keeps the text', () => {
      const { text } = sanitize(
        `curl -d @mail.json -H "X-Key: ${realisticKey}" api.example.test && echo done`,
      );
      expect(text).toContain('X-Key: [REDACTED_SENDGRID_KEY]"');
      expect(text).toContain('&& echo done');
      expect(text).not.toContain('SG.');
      expect(text).not.toContain('Zx9_Yw');
      expect(text).not.toContain('fEdCbA');
    });
  });

  describe('Docker Hub and GitLab tokens', () => {
    // Built at runtime so this file does not trip GitHub secret scanning.
    const dockerPrefix = ['dckr', 'pat', ''].join('_');
    const gitLabToken = (kind: string, body: string): string =>
      [kind, body].join('-');

    it.each([
      ['alphanumeric', `${dockerPrefix}2b3cXyZq9mN7Lk5Jh4Gf3Ds1Aa`],
      ['with - and _', `${dockerPrefix}2b3c-Xy_Zq9mN7Lk5Jh4Gf3Ds1A`],
      ['ending in -', `${dockerPrefix}2b3cXyZq9mN7Lk5Jh4Gf3Ds1Aa-`],
    ])('redacts a bare Docker Hub token %s', (_label, token) => {
      expect(sanitize(token).text).toBe('[REDACTED_DOCKER_TOKEN]');
      expect(
        sanitize(`echo ${token} | docker login -u me --password-stdin`).text,
      ).toBe(
        'echo [REDACTED_DOCKER_TOKEN] | docker login -u me --password-stdin',
      );
    });

    it.each([
      ['glpat', 'AbCdEfGhIj' + 'KlMnOpQrSt'],
      ['glrt', 'AbCd-fGh_j' + 'KlMnOpQrSt'],
      ['glrt', 't1_AbCdEfGhIj' + 'KlMnOpQrSt'],
      ['gldt', 'AbCdEfGhIj' + 'KlMnOpQrSt'],
      ['glptt', 'abcdef0123'.repeat(4)],
      ['glcbt', '64_AbCdEfGhIj' + 'KlMnOpQrSt'],
      ['gloas', 'abcdef01'.repeat(8)],
    ])('redacts a bare GitLab %s- token (%s)', (kind, body) => {
      const token = gitLabToken(kind, body);
      expect(sanitize(token).text).toBe('[REDACTED_GITLAB_TOKEN]');
      expect(sanitize(`token ${token}, next`).text).toBe(
        'token [REDACTED_GITLAB_TOKEN], next',
      );
    });

    it('redacts every segment of a JWT-format GitLab CI job token', () => {
      const jwt = [
        'eyJhbGciOiJSUzI1NiJ9',
        'eyJzdWIiOiJqb2JfMTIzNDU2In0',
        'abcDEF123456-_ghiJKL',
      ].join('.');
      const token = gitLabToken('glcbt', jwt);
      expect(sanitize(token).text).toBe('[REDACTED_GITLAB_TOKEN]');
      expect(sanitize(`token ${token}, next`).text).toBe(
        'token [REDACTED_GITLAB_TOKEN], next',
      );
    });

    it('keeps prefixes that carry no token', () => {
      const text = `Tokens start with ${dockerPrefix} or gldt- or glrt-short`;
      expect(sanitize(text).text).toBe(text);
    });
  });

  describe('Atlassian API tokens', () => {
    // Built at runtime so this file does not trip GitHub secret scanning.
    const prefix = ['ATA', 'TT3xFfGF0'].join('');
    const body =
      'T5JNjRz8bXo0v-4M8o7xYzZ8_Q1pYk3EjNcZpQ9xHkR7vLmT2sWqA1bC3dE5f' +
      'G7hI9jK0lM2nO4pQ6rS8tU0vW2xY4z';
    const token = `${prefix}${body}=A1B2C3D4`;

    it.each([
      ['with its checksum', token],
      ['with a URL-encoded checksum', `${prefix}${body}%3DA1B2C3D4`],
      ['without a checksum', `${prefix}${body}`],
      ['with - and _ every few characters', `${prefix}ab-cd_ef-gh_ij=0A1B2C3D`],
      ['cut short', `${prefix}abcdefghij`],
      ['with a body ending in -', `${prefix}${body}-=A1B2C3D4`],
    ])('redacts a token %s as one placeholder', (_label, value) => {
      expect(sanitize(value).text).toBe('[REDACTED_ATLASSIAN_TOKEN]');
      expect(sanitize(`token ${value}, next`).text).toBe(
        'token [REDACTED_ATLASSIAN_TOKEN], next',
      );
    });

    it.each([
      [
        `Authorization: Bearer ${token}`,
        'Authorization: Bearer [REDACTED_ATLASSIAN_TOKEN]',
      ],
      [
        `export JIRA_API_TOKEN=${token} && run`,
        'export JIRA_API_TOKEN=[REDACTED_ATLASSIAN_TOKEN] && run',
      ],
      [`{"key": "${token}"}`, '{"key": "[REDACTED_ATLASSIAN_TOKEN]"}'],
    ])('leaves no body or checksum fragment in context', (input, expected) => {
      expect(sanitize(input).text).toBe(expected);
    });

    it('leaves no fragment in curl -u and URL credentials', () => {
      const texts = [
        `curl -u me@example.com:${token} https://x.atlassian.net/rest`,
        `git clone https://me:${token}@bitbucket.org/team/repo.git`,
      ].map((input) => sanitize(input).text);
      for (const text of texts) {
        expect(text).not.toMatch(/ATATT|T5JNjRz8|4M8o7x|Q1pYk3|A1B2C3D4/);
      }
    });

    it('keeps a prefix that carries no token', () => {
      const text = `Tokens start with ATATT or ${prefix} today`;
      expect(sanitize(text).text).toBe(text);
    });
  });

  describe('Databricks and Square tokens', () => {
    // Built at runtime so this file does not trip GitHub secret scanning.
    const hexBody = '1a2b3c4d5e6f7a8b'.repeat(2);
    const databricksToken = ['da', 'pi', hexBody].join('');
    const squarePrefix = ['sq0', 'atp-'].join('');

    it.each([
      ['without a suffix', databricksToken],
      ['with a -<n> suffix', `${databricksToken}-2`],
      ['with a longer -<n> suffix', `${databricksToken}-13`],
    ])('redacts a bare Databricks token %s', (_label, token) => {
      expect(sanitize(token).text).toBe('[REDACTED_DATABRICKS_TOKEN]');
      expect(sanitize(`use ${token} for the workspace.`).text).toBe(
        'use [REDACTED_DATABRICKS_TOKEN] for the workspace.',
      );
    });

    it.each([
      ['alphanumeric', `${squarePrefix}1a2B3c4D5e6F7g8H9i0J1k`],
      ['with - and _', `${squarePrefix}1a2B-c4D5e6F_g8H9i0J1k`],
      ['ending in -', `${squarePrefix}1a2B3c4D5e6F7g8H9i0J1-`],
    ])('redacts a bare Square token %s', (_label, token) => {
      expect(sanitize(token).text).toBe('[REDACTED_SQUARE_TOKEN]');
      expect(sanitize(`Square token is ${token}, next`).text).toBe(
        'Square token is [REDACTED_SQUARE_TOKEN], next',
      );
    });

    it.each([
      ['another word glued to hex', `use blob${hexBody} here`],
      ['a word that only ends in dapi', `use my${databricksToken} here`],
      ['dapi with a short hex tail', 'use dapi1a2b3c4d here'],
      ['prefixes that carry no token', `dapi and ${squarePrefix} or sq0atp-id`],
    ])('keeps %s', (_label, text) => {
      expect(sanitize(text).text).toBe(text);
    });
  });

  describe('Google OAuth access tokens', () => {
    // Built at runtime so this file does not trip GitHub secret scanning.
    const accessToken = [
      'ya29',
      'a0AfB_byC1x2Y3z4-QwErTyUiOp_AsDfGhJkL-' + 'ZxCvBnM1234567890abcdEFGH',
    ].join('.');
    const dottedAccessToken = [
      'ya29',
      'c',
      'b0Aa_Xy-9kL2mNp4Qr7sTzW8vU6cD5e' + 'Fg-H_iJ3kL4mN5oP6qR',
    ].join('.');

    it.each([
      ['a token with - and _', accessToken],
      ['a token with extra . segments', dottedAccessToken],
    ])('redacts %s bare, as one placeholder', (_label, token) => {
      const { text, redacted } = sanitize(token);
      expect(text).toBe('[REDACTED_GOOGLE_TOKEN]');
      expect(redacted).toBeGreaterThan(0);
    });

    it('redacts gcloud output inside surrounding text and keeps the text', () => {
      const { text } = sanitize(
        `$ gcloud auth print-access-token\n${accessToken}\nnext line. ${dottedAccessToken}.`,
      );
      expect(text).toBe(
        '$ gcloud auth print-access-token\n[REDACTED_GOOGLE_TOKEN]\nnext line. [REDACTED_GOOGLE_TOKEN].',
      );
    });

    it.each([
      `Bearer ${accessToken}`,
      `Authorization: Bearer ${dottedAccessToken}`,
    ])('still redacts the Bearer form fully: %s', (input) => {
      const { text } = sanitize(input);
      expect(text).toBe(input.replace(/ya29\.\S+/, '[REDACTED_TOKEN]'));
      expect(text).not.toContain('ya29');
    });

    it('leaves a short ya29. string alone', () => {
      expect(sanitize('see ya29.abc').text).toBe('see ya29.abc');
    });
  });

  describe('Azure Storage credentials', () => {
    // Built from parts so this file does not trip GitHub secret scanning.
    // This is the public Azurite development key, not a real credential.
    const azuriteKey = [
      'Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsu',
      'Fq2UVErCz4I6tq/K1SZFPTOtr/KBHBeksoGMGw==',
    ].join('');
    const azuriteConnectionString = [
      'DefaultEndpointsProtocol=http',
      'AccountName=devstoreaccount1',
      `AccountKey=${azuriteKey}`,
      'BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1',
    ].join(';');

    it('redacts the whole AccountKey of an Azurite connection string', () => {
      const { text, redacted } = sanitize(azuriteConnectionString);
      expect(text).toContain('AccountKey=[REDACTED_SECRET];BlobEndpoint=');
      expect(text).toContain('AccountName=devstoreaccount1');
      expect(text).not.toContain('Eby8vd');
      expect(text).not.toContain('K1SZFPTOtr');
      expect(text).not.toContain('KBHBeksoGMGw');
      expect(text).not.toContain('==');
      expect(redacted).toBeGreaterThan(0);
    });

    it('redacts an AccountKey containing + and quoted in a command', () => {
      const key = ['ab+CD/ef', 'GH+ij/KL', 'mn+OP/qr=='].join('');
      const { text } = sanitize(
        `export AZURE_STORAGE_CONNECTION_STRING="AccountName=x;AccountKey=${key};EndpointSuffix=core.windows.net"`,
      );
      expect(text).toContain('AccountKey=[REDACTED_SECRET];EndpointSuffix=');
      expect(text).not.toContain('ab+CD');
      expect(text).not.toContain('GH+ij');
      expect(text).not.toContain('mn+OP');
    });

    it('redacts the whole URL-encoded sig of a SAS URL', () => {
      const signature = [
        'AbCdEf%2B',
        'gHiJkLmNoPqRsTuVwXyZ0123',
        '4567%2Fz%3D',
      ].join('');
      const sasUrl = `https://devstoreaccount1.blob.core.windows.net/container/file.txt?sv=2022-11-02&ss=b&srt=co&sp=r&se=2026-12-01T00:00:00Z&sig=${signature}&spr=https`;
      const { text, redacted } = sanitize(`curl "${sasUrl}"`);
      expect(text).toContain('&sig=[REDACTED_SECRET]&spr=https"');
      expect(text).toContain('sv=2022-11-02&ss=b');
      expect(text).not.toContain('AbCdEf');
      expect(text).not.toContain('gHiJkLmNoPqRsTuVwXyZ');
      expect(text).not.toContain('%2B');
      expect(text).not.toContain('%3D');
      expect(redacted).toBeGreaterThan(0);
    });

    it('redacts a sig that ends the URL', () => {
      const { text } = sanitize(
        'GET https://a.blob.core.windows.net/c/b?sp=r&sig=Zx9%2BYw8%3D done',
      );
      expect(text).toContain('&sig=[REDACTED_SECRET] done');
      expect(text).not.toContain('Zx9');
    });

    it('keeps punctuation that closes a SAS URL in prose', () => {
      const { text } = sanitize(
        '(see https://a.blob.core.windows.net/c/b?sp=r&sig=Zx9%2BYw8%3D).',
      );
      expect(text).toContain('&sig=[REDACTED_SECRET]).');
    });

    it('leaves words that merely contain sig alone', () => {
      const { text } = sanitize('design=flat config=signature=on');
      expect(text).toBe('design=flat config=signature=on');
    });
  });

  describe('age encryption keys', () => {
    // Built from parts so this file does not trip secret scanners.
    const bech32Body = 'QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L'
      .repeat(2)
      .slice(0, 58);
    const ageIdentity = ['AGE', 'SECRET', 'KEY', '1'].join('-') + bech32Body;
    const ageRecipient = 'age1' + bech32Body.toLowerCase();

    it('redacts a bare age secret key', () => {
      const { text } = sanitize(`echo ${ageIdentity} | sops -d x && run`);

      expect(text).toBe('echo [REDACTED_AGE_KEY] | sops -d x && run');
      expect(text).not.toContain(bech32Body.slice(0, 16));
    });

    it('redacts a lowercase age secret key', () => {
      const { text } = sanitize(`echo ${ageIdentity.toLowerCase()} end`);

      expect(text).toBe('echo [REDACTED_AGE_KEY] end');
    });

    it('redacts an age secret key in a commented key-file line', () => {
      const { text } = sanitize(`# ${ageIdentity}`);

      expect(text).toBe('# [REDACTED_AGE_KEY]');
    });

    it('redacts the key line of an age key file and keeps the recipient comment', () => {
      const keyFile = [
        '# created: 2026-11-28T10:00:00Z',
        `# public key: ${ageRecipient}`,
        ageIdentity,
      ].join('\n');

      const { text } = sanitize(keyFile);

      expect(text).toContain(`# public key: ${ageRecipient}`);
      expect(text).toContain('\n[REDACTED_AGE_KEY]');
      expect(text).not.toContain(bech32Body.slice(0, 16));
    });

    it('leaves a public age recipient unchanged', () => {
      const input = `age -r ${ageRecipient} -o out.age in.txt`;

      expect(sanitize(input).text).toBe(input);
    });
  });

  it('redacts the secret path of Slack incoming-webhook URLs', () => {
    // Built from parts so this file does not trip GitHub secret scanning.
    const secretPath = 'T024BE7LD/B01ABCDEF2G/' + 'abcdefGHIJKLmnopQRSTuvwx';
    const slackUrl = 'https://hooks.slack.com/' + 'services/' + secretPath;

    const { text } = sanitize(`curl -X POST ${slackUrl} -d hi`);

    expect(text).toBe(
      'curl -X POST https://hooks.slack.com/services/[REDACTED_SLACK_WEBHOOK] -d hi',
    );
    expect(text).not.toContain('T024BE7LD');
    expect(text).not.toContain('abcdefGHIJKLmnopQRSTuvwx');
  });

  it.each([
    'https://discord.com/api/webhooks',
    'https://discordapp.com/api/webhooks',
    'https://discord.com/api/v10/webhooks',
  ])('redacts the whole token segment of %s URLs', (prefix) => {
    const token =
      'AbCdEfGhIjKlMnOpQrStUvWxYz0123456789_-abcdefghijklmnopqrstuv';
    const url = `${prefix}/123456789012345678/${token}`;

    const { text } = sanitize(`curl ${url}`);

    expect(text).toContain('[REDACTED_DISCORD_WEBHOOK]');
    expect(text).not.toContain('_-abcdefghijklmnopqrstuv');
    expect(text).not.toContain('AbCdEf');
  });

  it('redacts values assigned to secret-looking names but not variable references', () => {
    expect(sanitize('API_KEY=abcdef123456789').text).toBe(
      'API_KEY=[REDACTED_SECRET]',
    );
    expect(sanitize('{"password": "hunter2hunter2"}').text).toContain(
      '[REDACTED_SECRET]',
    );
    expect(sanitize('curl -H "X-Token: $TOKEN"').text).toBe(
      'curl -H "X-Token: $TOKEN"',
    );
  });
});

describe('opaque identifiers and over-redaction', () => {
  it('redacts long hex and base64-looking identifiers in quoted commands', () => {
    const text = sanitize(
      'Z=fce85d5e792410fcef1a6cedbfccf30b curl api/zones/$Z sha 3b18e512dba79e4c8300dd08aeb37f8e728b8dad',
    ).text;
    expect(text).toBe('Z=[REDACTED_ID] curl api/zones/$Z sha [REDACTED_ID]');
    expect(
      sanitize('blob dGhpcyBpcyBhIHZlcnkgbG9uZyBzZWNyZXQ=').text,
    ).toContain('[REDACTED_ID]');
    expect(sanitize('id aB3dE5gH7jK9mN1pQ3sT5vX7zA9cD1fG3hJ5').text).toContain(
      '[REDACTED_ID]',
    );
  });

  it('keeps readable slugs, paths, uuids, short shas and plain words', () => {
    for (const keep of [
      'LRN-048-storefront-404-has-no-hooks-and-grid-recipe-is-home-archive-scoped',
      '/Users/someone/projects/hyntx/src/core/sanitizer.test.ts',
      '5c891b41-c7e2-49b4-b505-581fdaaaba44',
      'commit 3edcc93 and 193d36b',
      'internationalizationconfigurationmanager',
    ]) {
      expect(sanitize(keep).text).toBe(keep);
    }
  });

  it('leaves ordinary numbers alone', () => {
    for (const keep of [
      'output tokens per turn: 12010 vs 7824',
      'epoch 1727959200 and 1727959200000',
      'port 54321 listening, 123456789 rows, 12345678900 bytes',
      'order 4111111111111112 failed',
      'build 2026 10 03',
    ]) {
      expect(sanitize(keep).text).toBe(keep);
    }
  });

  it('still redacts labelled or separated personal numbers', () => {
    expect(sanitize('tel: 5551234567').text).toContain('[REDACTED_PHONE]');
    expect(sanitize('+34612345678').text).toContain('[REDACTED_PHONE]');
    expect(sanitize('ssn 123456789').text).toContain('[REDACTED_SSN]');
    expect(sanitize('Springfield, IL 62704').text).toContain(
      '[REDACTED_ZIP_CODE]',
    );
    expect(sanitize('zip code 90210').text).toContain('[REDACTED_ZIP_CODE]');
    expect(sanitize('card 4111111111111111').text).toContain(
      '[REDACTED_CREDIT_CARD]',
    );
  });

  it('does not treat code words as names or documents', () => {
    expect(sanitize('hello world and hey there').text).toBe(
      'hello world and hey there',
    );
    expect(sanitize('passport strategy and driver license checker').text).toBe(
      'passport strategy and driver license checker',
    );
  });
});

describe('sanitize: review findings', () => {
  const realAnthropicKey = `sk-ant-api03-${'aB3_xY-9'.repeat(12)}_tail-END_marker`;

  it('redacts a whole Anthropic key including underscores', () => {
    const { text } = sanitize(`export KEY=${realAnthropicKey} && run`);
    expect(text).not.toContain('tail');
    expect(text).not.toContain('marker');
    expect(text).not.toContain('aB3_');
    expect(text).toContain('&& run');
  });

  it.each([
    ['sk-proj-' + 'Ab1_cD2-'.repeat(8)],
    ['hf_' + 'abcDEF1234'.repeat(4)],
    ['npm_' + 'abcDEF1234'.repeat(4)],
  ])('redacts provider token %s', (token) => {
    const { text } = sanitize(`use ${token} now`);
    expect(text).not.toContain(token.slice(4, 20));
    expect(text).toContain('[REDACTED_');
  });

  it.each([
    ['postgres://admin:hunter2@localhost/app', 'hunter2'],
    ['redis://:s3cretpw@cache:6379', 's3cretpw'],
    ['amqp://user:p@ss@broker/vhost', 'p@ss'],
    ['mysql -u root -pSuperSecret db', 'SuperSecret'],
    ['tool --password hunter22 --x', 'hunter22'],
    ['tool --password=hunter22', 'hunter22'],
    ['curl -u deploy:pa55word https://x.test', 'pa55word'],
    ['password: "two words"', 'two words'],
    ['PASSWORD=hunter2', 'hunter2'],
    ["curl -H 'Cookie: session=abcdef123456; theme=dark' x", 'abcdef123456'],
    ['Authorization: Basic dXNlcjpwYXNz', 'dXNlcjpwYXNz'],
  ])('does not leak the secret in %s', (input, secret) => {
    expect(sanitize(input).text).not.toContain(secret);
  });

  it.each([
    ['docker login -u me -p S3cretPass registry.example.com', 'S3cretPass'],
    [
      'echo "$PW" | docker login -u me -p S3cretPass registry.example.com',
      'S3cretPass',
    ],
    ['docker login -pS3cretPass registry.example.com', 'S3cretPass'],
    ['docker login -u me --password S3cretPass', 'S3cretPass'],
    ['sshpass -p S3cretPass ssh deploy@host', 'S3cretPass'],
    ["sshpass -p 'S3cret Pass' ssh deploy@host", 'S3cret Pass'],
    ['redis-cli -h cache -p 6379 -a S3cretPass ping', 'S3cretPass'],
  ])('redacts the short password flag in %s', (input, secret) => {
    const { text } = sanitize(input);
    expect(text).not.toContain(secret);
    expect(text).toContain('[REDACTED_SECRET]');
  });

  it('keeps the rest of a short-flag password command readable', () => {
    expect(sanitize('redis-cli -h cache -p 6379 -a S3cretPass ping').text).toBe(
      'redis-cli -h cache -p 6379 -a [REDACTED_SECRET] ping',
    );
    expect(sanitize('sshpass -p S3cretPass ssh deploy@host').text).toBe(
      'sshpass -p [REDACTED_SECRET] ssh deploy@host',
    );
  });

  it.each([
    'mkdir -p src/core/utils',
    'git commit -a -m "fix the parser"',
    'docker run -p 8080:80 nginx',
    'docker login -u me --password-stdin registry.example.com',
    'sshpass -e ssh deploy@host',
    'sshpass -p $SSHPASS ssh deploy@host',
    'redis-cli -h cache -p 6379 ping',
    'cp -a src dist && mkdir -p out',
  ])('leaves unrelated short flags in %s unchanged', (input) => {
    expect(sanitize(input).text).toBe(input);
  });

  describe('tool password arguments (RPT-021)', () => {
    const pw = 'Zq9xW3vT7pL2';

    it.each([
      [
        `openssl pkcs12 -export -passout pass:${pw} -out a.p12`,
        `openssl pkcs12 -export -passout pass:[REDACTED_SECRET] -out a.p12`,
      ],
      [
        `openssl rsa -in k.pem -passin pass:${pw}`,
        `openssl rsa -in k.pem -passin pass:[REDACTED_SECRET]`,
      ],
      [
        `openssl rsa -in k.pem -passin 'pass:two words'`,
        `openssl rsa -in k.pem -passin 'pass:[REDACTED_SECRET]'`,
      ],
      [
        `openssl enc -aes-256-cbc -pass pass:${pw} -in f`,
        `openssl enc -aes-256-cbc -pass [REDACTED_SECRET] -in f`,
      ],
      [
        `gpg --batch --passphrase ${pw} -d f.gpg`,
        `gpg --batch --passphrase [REDACTED_SECRET] -d f.gpg`,
      ],
      [
        `gpg --batch --passphrase=${pw} -d f.gpg`,
        `gpg --batch --passphrase=[REDACTED_SECRET] -d f.gpg`,
      ],
      [
        `keytool -importkeystore -storepass ${pw} -keypass ${pw}`,
        `keytool -importkeystore -storepass [REDACTED_SECRET] -keypass [REDACTED_SECRET]`,
      ],
      [
        `keytool -importkeystore -srcstorepass ${pw} -deststorepass ${pw}`,
        `keytool -importkeystore -srcstorepass [REDACTED_SECRET] -deststorepass [REDACTED_SECRET]`,
      ],
      [`zip -P ${pw} out.zip f`, `zip -P [REDACTED_SECRET] out.zip f`],
      [
        `zip -r -P ${pw} out.zip dir`,
        `zip -r -P [REDACTED_SECRET] out.zip dir`,
      ],
      [`unzip -P ${pw} out.zip`, `unzip -P [REDACTED_SECRET] out.zip`],
      [`7z a -p${pw} out.7z f`, `7z a -p[REDACTED_SECRET] out.7z f`],
      [`7za x -p${pw} out.7z`, `7za x -p[REDACTED_SECRET] out.7z`],
      [`htpasswd -nb admin ${pw}`, `htpasswd -nb admin [REDACTED_SECRET]`],
      [
        "htpasswd -nb admin 'two words'",
        "htpasswd -nb admin '[REDACTED_SECRET]'",
      ],
      [
        `htpasswd -b .htpasswd admin ${pw}`,
        `htpasswd -b .htpasswd admin [REDACTED_SECRET]`,
      ],
      [
        `htpasswd -cbB .htpasswd admin ${pw}`,
        `htpasswd -cbB .htpasswd admin [REDACTED_SECRET]`,
      ],
      [
        `htpasswd -B -C 12 -b .htpasswd admin ${pw}`,
        `htpasswd -B -C 12 -b .htpasswd admin [REDACTED_SECRET]`,
      ],
    ])('redacts the password in %s', (input, expected) => {
      const { text } = sanitize(input);
      expect(text).not.toContain(pw);
      expect(text).not.toContain('two words');
      expect(text).toBe(expected);
    });

    it.each([
      'ssh -p 2222 deploy@host',
      'scp -P 2222 a.zip deploy@host:',
      'zip -r out.zip dir',
      'unzip -p out.zip file.txt',
      'unzip -o out.zip -d dist',
      'tar -cPf backup.zip dir',
      '7z a -p out.7z f',
      '7z x out.7z -o/tmp/out',
      'psql -h db -p 5432 app',
      'openssl rsa -in k.pem -passin env:KEY_PASS',
      'openssl rsa -in k.pem -passin file:pw.txt',
      'gpg --batch --passphrase-file pw.txt -d f.gpg',
      'gpg --batch --passphrase-fd 0 -d f.gpg',
      'keytool -list -storepass:env STORE_PASS',
      'htpasswd -n admin',
      'htpasswd -B .htpasswd admin',
      'htpasswd -nb admin $HTPASS',
    ])('leaves %s unchanged', (input) => {
      expect(sanitize(input).text).toBe(input);
    });
  });

  describe('database and directory client passwords (RPT-022)', () => {
    const pw = 'Zq9xW3vT7pL2';

    it.each([
      [
        `mongosh "mongodb://localhost" -u admin -p ${pw}`,
        `mongosh "mongodb://localhost" -u admin -p [REDACTED_SECRET]`,
      ],
      [
        `mongosh -u admin -p ${pw} mydb`,
        `mongosh -u admin -p [REDACTED_SECRET] mydb`,
      ],
      [
        `mongo --host h -u admin -p ${pw}`,
        `mongo --host h -u admin -p [REDACTED_SECRET]`,
      ],
      [
        `mongodump -u admin -p ${pw} --db x`,
        `mongodump -u admin -p [REDACTED_SECRET] --db x`,
      ],
      [
        `mongorestore -u admin -p ${pw} dump/`,
        `mongorestore -u admin -p [REDACTED_SECRET] dump/`,
      ],
      [
        `mongoexport -u admin -p '${pw}' -c users`,
        `mongoexport -u admin -p '[REDACTED_SECRET]' -c users`,
      ],
      [
        `mongoimport -u admin -p=${pw} -c users f.json`,
        `mongoimport -u admin -p=[REDACTED_SECRET] -c users f.json`,
      ],
      [
        `ldapsearch -D cn=admin -w ${pw} -b dc=x`,
        `ldapsearch -D cn=admin -w [REDACTED_SECRET] -b dc=x`,
      ],
      [
        `ldapmodify -x -D cn=admin,dc=x -w ${pw} -f a.ldif`,
        `ldapmodify -x -D cn=admin,dc=x -w [REDACTED_SECRET] -f a.ldif`,
      ],
      [
        `ldapadd -x -D cn=admin -w "${pw}" -f a.ldif`,
        `ldapadd -x -D cn=admin -w "[REDACTED_SECRET]" -f a.ldif`,
      ],
      [
        `ldapdelete -x -D cn=admin -w ${pw} uid=bob,dc=x`,
        `ldapdelete -x -D cn=admin -w [REDACTED_SECRET] uid=bob,dc=x`,
      ],
      [
        `ldappasswd -x -D cn=admin -w ${pw} -S uid=bob,dc=x`,
        `ldappasswd -x -D cn=admin -w [REDACTED_SECRET] -S uid=bob,dc=x`,
      ],
      [
        `ldapsearch -x -b dc=x "(&(uid=bob))" -D cn=admin -w ${pw}`,
        `ldapsearch -x -b dc=x "(&(uid=bob))" -D cn=admin -w [REDACTED_SECRET]`,
      ],
      [
        `ldapsearch -x -b dc=x '(|(uid=a)(uid=b))' -w ${pw}`,
        `ldapsearch -x -b dc=x '(|(uid=a)(uid=b))' -w [REDACTED_SECRET]`,
      ],
      [
        `ldapsearch -x -w${pw} -b dc=x`,
        `ldapsearch -x -w[REDACTED_SECRET] -b dc=x`,
      ],
      [
        `mongosh "mongodb://h/?a=1&b=2" -u admin -p ${pw}`,
        `mongosh "mongodb://h/?a=1&b=2" -u admin -p [REDACTED_SECRET]`,
      ],
      [
        `smbclient -U admin%${pw} //srv/share`,
        `smbclient -U admin%[REDACTED_SECRET] //srv/share`,
      ],
      [
        `smbclient //srv/share -U admin%${pw}`,
        `smbclient //srv/share -U admin%[REDACTED_SECRET]`,
      ],
      [
        `smbclient -U 'DOM\\admin%${pw}' //srv/share`,
        `smbclient -U 'DOM\\admin%[REDACTED_SECRET]' //srv/share`,
      ],
      [
        `smbclient --user=admin%${pw} //srv/share`,
        `smbclient --user=admin%[REDACTED_SECRET] //srv/share`,
      ],
    ])('redacts the password in %s', (input, expected) => {
      const { text } = sanitize(input);
      expect(text).not.toContain(pw);
      expect(text).toBe(expected);
    });

    it.each([
      'mkdir -p src/core/utils',
      'ls -w 80',
      'mongosh --port 27017 mydb',
      'mongodump -u admin -p $MONGO_PW --db x',
      'ldapsearch -x -D cn=admin -W -b dc=x',
      'ldapsearch -x -D cn=admin -w $LDAP_PW -b dc=x',
      'ldapsearch -x -y pw.txt -b dc=x',
      'smbclient -U admin //srv/share',
      'smbclient -L srv -N',
      'mongosh mydb && mkdir -p out',
      'ldapsearch -x -b dc=x | fold -w 80',
      'docker run -d --name mongo -p 27017:27017 mongo:7',
      'docker run --name mongo -p 127.0.0.1:27017:27017/tcp mongo:7',
    ])('leaves %s unchanged', (input) => {
      expect(sanitize(input).text).toBe(input);
    });
  });

  describe('AWS CLI secrets set as positional arguments (RPT-024)', () => {
    // Built from parts so secret scanners do not flag the fixture.
    const secretKey = ['wJalrXUtnFEMI', 'K7MDENG', 'bPxRfiCYEXAMPLEKEY'].join(
      '/',
    );
    const sessionToken = [
      'IQoJb3JpZ2luX2VjEJr',
      '/////////wEaCXVzLWVhc3QtMSJHMEUCIQD',
      '+abc/def+ghi==',
    ].join('');
    const secretName = ['aws', 'secret', 'access', 'key'].join('_');
    const tokenName = ['aws', 'session', 'token'].join('_');

    it.each([
      [
        `aws configure set ${secretName} ${secretKey}`,
        `aws configure set ${secretName} [REDACTED_SECRET]`,
      ],
      [
        `aws configure set ${tokenName} ${sessionToken}`,
        `aws configure set ${tokenName} [REDACTED_SECRET]`,
      ],
      [
        `aws configure set ${secretName} ${secretKey} --profile dev`,
        `aws configure set ${secretName} [REDACTED_SECRET] --profile dev`,
      ],
      [
        `aws configure set ${secretName} "${secretKey}"`,
        `aws configure set ${secretName} "[REDACTED_SECRET]"`,
      ],
      [
        `aws configure set profile.dev.${tokenName} '${sessionToken}'`,
        `aws configure set profile.dev.${tokenName} '[REDACTED_SECRET]'`,
      ],
      [
        `aws configure set ${secretName} ${secretKey} && aws s3 ls`,
        `aws configure set ${secretName} [REDACTED_SECRET] && aws s3 ls`,
      ],
    ])('redacts the value in %s', (input, expected) => {
      const { text } = sanitize(input);
      expect(text).not.toContain('EXAMPLEKEY');
      expect(text).not.toContain('ghi==');
      expect(text).toBe(expected);
    });

    it('redacts the exact example from the report', () => {
      expect(
        sanitize(`aws configure set ${secretName} ${secretKey}`).text,
      ).toBe(`aws configure set ${secretName} [REDACTED_SECRET]`);
    });

    it.each([
      `aws configure set ${secretName} $AWS_SECRET`,
      `aws configure set ${tokenName} "$AWS_SESSION_TOKEN"`,
      `aws configure set ${secretName} \${AWS_SECRET}`,
      `aws configure get ${secretName} --profile dev`,
      `aws configure get ${tokenName}`,
      `the ${secretName} is stored in the credentials file`,
    ])('leaves %s unchanged', (input) => {
      expect(sanitize(input).text).toBe(input);
    });
  });

  describe('ssh-keygen passphrases (RPT-025)', () => {
    it('redacts the old and the new passphrase from the report', () => {
      expect(sanitize('ssh-keygen -p -P oldpass -N newpass -f k').text).toBe(
        'ssh-keygen -p -P [REDACTED_SECRET] -N [REDACTED_SECRET] -f k',
      );
    });

    it.each([
      [
        'ssh-keygen -t ed25519 -N hunter2 -f k',
        'ssh-keygen -t ed25519 -N [REDACTED_SECRET] -f k',
      ],
      [
        "ssh-keygen -t ed25519 -N 'two words' -f k",
        "ssh-keygen -t ed25519 -N '[REDACTED_SECRET]' -f k",
      ],
      [
        'ssh-keygen -t ed25519 -N "two words" -f k',
        'ssh-keygen -t ed25519 -N "[REDACTED_SECRET]" -f k',
      ],
      [
        "ssh-keygen -p -P 'old one' -N 'new one' -f k",
        "ssh-keygen -p -P '[REDACTED_SECRET]' -N '[REDACTED_SECRET]' -f k",
      ],
      [
        '/usr/bin/ssh-keygen -N hunter2 -f k && ls -N x',
        '/usr/bin/ssh-keygen -N [REDACTED_SECRET] -f k && ls -N x',
      ],
      [
        'ssh-keygen -t ed25519 -C "a|b" -N hunter2 -f k',
        'ssh-keygen -t ed25519 -C "a|b" -N [REDACTED_SECRET] -f k',
      ],
    ])('redacts the passphrases in %s', (input, expected) => {
      const { text } = sanitize(input);
      expect(text).not.toContain('hunter2');
      expect(text).not.toContain('words');
      expect(text).toBe(expected);
    });

    it.each([
      'ssh-keygen -t ed25519 -N "" -f k',
      "ssh-keygen -t ed25519 -N '' -f k",
      'ssh-keygen -t ed25519 -N "$PASS" -f k',
      'ssh-keygen -t ed25519 -N $PASS -f k',
      'ssh-keygen -p -P "${OLD}" -N "$NEW" -f k',
      'ssh-keygen -l -f k.pub',
      'ls -N notes',
      'ssh-agent -P allowed && ls -N x',
      'ssh-keygen -l -f k.pub; ls -N x',
      'my-ssh-keygen -N notsecret',
      'ssh-keygen -t ed25519 -C "key -N plain" -f k',
    ])('leaves %s unchanged', (input) => {
      expect(sanitize(input).text).toBe(input);
    });
  });

  it('redacts a PEM block cut off before its END line', () => {
    const body = 'MIIEvQIBADANBgkqhkiG9w0BAQEFAASC'.repeat(5);
    const { text } = sanitize(
      `-----BEGIN PRIVATE KEY-----\n${body}\n${body.slice(0, 20)}`,
    );
    expect(text).toBe('[REDACTED_PEM_KEY]');
  });

  it.each(['Hey Claude, fix this', 'Hello World program', 'Hi there team'])(
    'keeps %s readable',
    (input) => {
      expect(sanitize(input).text).toBe(input);
    },
  );

  it('still redacts a greeted person name', () => {
    expect(sanitize('Hi John Smith, thanks').text).toContain('[REDACTED_NAME]');
  });

  it('keeps version numbers and git commit ids', () => {
    expect(sanitize('upgrade to version 1.2.3.4 today').text).toContain(
      '1.2.3.4',
    );
    expect(sanitize('pkg@2.0.1.5').text).toContain('2.0.1.5');
    const sha = 'a'.repeat(20) + 'b1c2d3e4f5'.repeat(2);
    expect(sanitize(`git cherry-pick ${sha}`).text).toContain(sha);
    expect(sanitize('server at 10.20.30.40 failed').text).toContain(
      '[REDACTED_IPV4]',
    );
  });

  it('redacts a bare 40-hex string outside git context', () => {
    const hex = 'c0ffee'.repeat(6) + 'abcd';
    expect(sanitize(`token ${hex}`).text).toContain('[REDACTED_ID]');
  });

  it('keeps remote targets readable but hides the account', () => {
    expect(sanitize('ssh deploy@build.example.com uptime').text).toBe(
      'ssh [REDACTED_USER]@build.example.com uptime',
    );
    expect(sanitize('mail me at ana@example.com').text).toContain(
      '[REDACTED_EMAIL]',
    );
  });
});
