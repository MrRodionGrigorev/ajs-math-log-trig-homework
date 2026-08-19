import Magician from '../Magician';
import Daemon from '../Daemon';

describe.each([
  [Magician, 'Magician'],
  [Daemon, 'Daemon'],
])('%s', (CharacterClass, expectedType) => {
  let character;

  beforeEach(() => {
    character = new CharacterClass('Merlin');
  });

  test('creates a character with the correct properties', () => {
    expect(character).toMatchObject({
      name: 'Merlin',
      type: expectedType,
      baseAttack: 100,
      distance: 1,
    });
    expect(character.stoned).toBe(false);
  });

  test.each([
    [1, 100],
    [2, 90],
    [3, 80],
    [4, 70],
    [5, 60],
  ])('calculates attack at distance %i', (distance, expected) => {
    character.attack = distance;
    expect(character.attack).toBe(expected);
  });

  test('reduces attack when stoned', () => {
    character.attack = 2;
    character.stoned = true;

    expect(character.stoned).toBe(true);
    expect(character.attack).toBe(85);
  });

  test('rounds stoned attack', () => {
    character.attack = 3;
    character.stoned = 1;

    expect(character.attack).toBe(72);
  });

  test('does not return negative attack', () => {
    character.attack = 20;
    expect(character.attack).toBe(0);
  });

  test.each([0, -1, 1.5, '2'])('rejects invalid distance %p', (distance) => {
    expect(() => {
      character.attack = distance;
    }).toThrow(RangeError);
  });
});
