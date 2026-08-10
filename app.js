1
var number = 20;
if ( number % 2 === 0 ){
    console.log("zoj");
}else{
    console.log("fard");
}
const cart = [
    { name: "laptop", price: 70 },
    { name: "mouse", price: 100 },
    { name: "phone", price: 150 }
  ];
  
  
  let total = 0;
  
  
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }
  
  
  console.log("total:", total);
  
  
  if (total > 100) {
    console.log("discount applied");
  } else {
    console.log("no discount");
  }

  const day = 4;


switch(day){

  case 3:
  case 4:
    console.log("soon weekend");
    break;


  case 5:
  case 6:
    console.log("weekend");
    break;


  default:
    console.log("looking for weekend");
}