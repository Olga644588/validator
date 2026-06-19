const Validator = require('../src/validator');

describe('Validator', () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
  });

  test('должен выбрасывать ошибку, если имя пользователя не является строкой', () => {
    expect(() => validator.validateUsername(123)).toThrow('Username must be a string');
    expect(() => validator.validateUsername(null)).toThrow('Username must be a string');
    expect(() => validator.validateUsername(undefined)).toThrow('Username must be a string');
  });

  describe('validateUsername', () => {
    test('должен возвращать true для корректных имён пользователей', () => {
      expect(validator.validateUsername('john_doe')).toBe(true);
      expect(validator.validateUsername('user-name')).toBe(true);
      expect(validator.validateUsername('test123user')).toBe(true);
      expect(validator.validateUsername('a-b_c')).toBe(true);
    });

    test('должен возвращать false для имён с недопустимыми символами', () => {
      expect(validator.validateUsername('john@doe')).toBe(false);
      expect(validator.validateUsername('user#name')).toBe(false);
      expect(validator.validateUsername('тест')).toBe(false); 
      expect(validator.validateUsername('user name')).toBe(false); 
    });

    test('должен возвращать false для имён, начинающихся с недопустимых символов', () => {
      expect(validator.validateUsername('_john')).toBe(false);
      expect(validator.validateUsername('-user')).toBe(false);
      expect(validator.validateUsername('123test')).toBe(false);
    });

    test('должен возвращать false для имён, заканчивающихся недопустимыми символами', () => {
      expect(validator.validateUsername('john_')).toBe(false);
      expect(validator.validateUsername('user-')).toBe(false);
      expect(validator.validateUsername('test123')).toBe(false);
    });

    test('должен возвращать false для имён с более чем тремя цифрами подряд', () => {
      expect(validator.validateUsername('user1234')).toBe(false);
      expect(validator.validateUsername('1234user')).toBe(false);
      expect(validator.validateUsername('test5678test')).toBe(false);
      expect(validator.validateUsername('abc1234def')).toBe(false);
    });

    test('должен корректно обрабатывать пограничные случаи', () => {
      expect(validator.validateUsername('')).toBe(false);
      expect(validator.validateUsername('a')).toBe(true); 
      expect(validator.validateUsername('1a')).toBe(false); 
      expect(validator.validateUsername('a1')).toBe(false); 
      expect(validator.validateUsername('a_b')).toBe(true); 
      expect(validator.validateUsername('a-b')).toBe(true); 
    });
  });
});
