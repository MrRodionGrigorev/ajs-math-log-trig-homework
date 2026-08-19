export default class MagicCharacter {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    this.baseAttack = 100;
    this.distance = 1;
    this._stoned = false;
  }

  set attack(distance) {
    if (!Number.isInteger(distance) || distance < 1) {
      throw new RangeError('Distance must be a positive integer');
    }

    this.distance = distance;
  }

  get attack() {
    let result = this.baseAttack * (1 - (this.distance - 1) * 0.1);

    if (this.stoned) {
      result -= Math.log2(this.distance) * 5;
    }

    return Math.max(0, Math.round(result));
  }

  set stoned(value) {
    this._stoned = Boolean(value);
  }

  get stoned() {
    return this._stoned;
  }
}
