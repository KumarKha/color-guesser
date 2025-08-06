export class Color {
  constructor() {
    this.r = Math.floor(Math.random() * 256);
    this.g = Math.floor(Math.random() * 256);
    this.b = Math.floor(Math.random() * 256);
    this.colorString = `rgb(${this.r}, ${this.g}, ${this.b})`;
    this.activeColor = false;
  }
  createColorOptions(amount = 3) {
    let colorOptions = [];
    colorOptions.push(this);
    this.activeColor = true;

    for (let i = 0; i < amount - 1; i++) {
      colorOptions.push(new Color());
    }

    return shuffleArray(colorOptions);
  }
}
// prettier-ignore-start
const shuffleArray = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};
// prettier-ignore-end
