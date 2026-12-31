const values = [56, 27, 19, 20, 38];
const evenOrOdd = values.map(function(element){
  return (element % 2) === 0;
});
console.log(evenOrOdd);

const fahrenheit = [72, 68, 70, 74, 77, 75, 79];
const celcius = [];
for(const element of fahrenheit){
  let c = (element - 32) * (5/9);
  celcius.push(c);
}
console.log(celcius);

const mountains = ['Swiss Alps', 'Mount Logan', 'Mount Fuji', 'Mauna Kea', 'Jotunheimen Mountains'];
function getMountainsNickname([alps, logan]){
  console.log(`The ${alps} are The Magical Mountains.`);
  console.log(`The ${logan} is The Snowy Paradise`);
}
getMountainsNickname(mountains);