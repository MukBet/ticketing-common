interface Color {
  red: number;
  green: number;
  blue: number;
}

const color: Color = {
  red: 255,
  green: 0,
  blue: 127,
};

console.log(`Color - R: ${color.red}, G: ${color.green}, B: ${color.blue}`);

export default color;