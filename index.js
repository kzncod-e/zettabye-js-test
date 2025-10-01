const findMaxNum = (str) => {
  let words = [];
  let length = [];
  for (let i = 0; i < str.length; i++) {
    words.push(str[i].split(" "));
    length.push(words[i].length);
  }
  const maxNum = Math.max(...length);
  return maxNum;
};

console.log(
  findMaxNum([
    "Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.",
    "Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.",
    "Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar.",
  ])
);
