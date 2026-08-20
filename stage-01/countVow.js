const countVow = (str) => {
  let count = 0;
  for (let char of str.toLowerCase()) {
    if ("aeiou".includes(char)) {
      count++;
    }
  }
  return count;
};

console.log(countVow("JavaScript"));
