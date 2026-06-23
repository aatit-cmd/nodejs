// const add = (a, b) => {
//   return a + b;
// };

// const sub = (a, b) => {
//   return a - b;
// };

// console.log(add(2, 3));

// module.exports = { add, sub };


// exports.add = (a, b) => {
//   return a + b;
// };

// exports.sub = (a, b) => {
//   return a - b;
// };

const add = (a, b) => {
  return a + b;
};

export const sub = (a, b) => {
  return a - b;
}; // named export

//? default export
// export default add
export default add;