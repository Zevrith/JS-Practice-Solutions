const lar3Num = (a, b, c) => {
  if (a > b) return a;
  else if (b > c) return b;
  else return c;
};
console.log(lar3Num(12, 34, 43));
