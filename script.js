let APIKEY="a4df89d9fad6f5a2cf119af7";
let API=`https://v6.exchangerate-api.com/v6/${APIKEY}/latest/USD`;
const fromDropDown= document.getElementById("from-currency-select");
const toDropDown= document.getElementById("to-currency-select");
const resetBtn = document.getElementById("reset-button");
const amount  =document.getElementById("amount");
const result =document.getElementById("result");
const convertBtn =document.getElementById("convert-button");


resetBtn.addEventListener('click', ()  => resetPage());


function resetPage(){
  console.log("Resetting the page!");
  amount.value ="";
  result.innerHTML="";
}
//create dropdown from the currencies array
currencies.forEach((currency)=> {
  const option =document.createElement("option");
  option.value =currency;
  option.text =currency;
  fromDropDown.add(option);
});
currencies.forEach((currency)=> {
  const option =document.createElement("option");
  option.value =currency;
  option.text =currency;
  toDropDown.add(option);
});

 //setting the default values
 fromDropDown.value ="USD";
 toDropDown.value="INR";

 let convertCurrency =() => {
  console.log ("clicked");
  const fromCurrency =fromDropDown.value;
  const toCurrency =toDropDown.value; 
  // If amount is not empty
  if(amount.value.length !=0){
    fetch(API).then((resp) => resp.json()) .then((data) => {
      console.log(data);
      let fromExchangeRate = data.conversion_rates[fromCurrency];
      let toExchangeRate = data.conversion_rates[toCurrency];


      const convertedamount =((amount.value)/fromExchangeRate)* toExchangeRate;
      result.innerHTML =`${amount.value} ${fromCurrency} = ${convertedamount.toFixed(2)} ${toCurrency}`;

    })

  }else{
    alert("Please fill in the amount");
  }
 };
 convertBtn.addEventListener("click", () => convertCurrency());
 window.addEventListener("load", ( )=> convertCurrency());