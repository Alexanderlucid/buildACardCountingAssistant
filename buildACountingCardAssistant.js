let count = 0;
function cc(card){
  switch(card){
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
      ++count;
      break;
    case 7:
    case 8:
    case 9:
      count;
      break;
    case 10:
    case "J":
    case "Q":
    case "K":
    case "A":
      --count
      break;
  }
  // Return statement here using if/else if
  // if(count <= 0){
  //   return `${count} Hold`
  // }else if(count>0){
  //   return `${count} Bet`
  // }
  // Same return statement using ternary operator and template literals
  return count <= 0 ? `${count} Hold` : `${count} Bet`
}

cc(1);cc("J");cc("K");cc(1);cc(7);cc(8);cc(9);cc(1);cc(1);cc(1);cc("A");cc(1);cc(1);cc(1);cc(1);cc(1);cc("Q");cc(1);cc(1);cc("Q");

console.log(count);
console.log(cc(5))
