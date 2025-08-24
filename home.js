// reuseable function add
function inputValueNumber(id) {
  const namberValue = parseInt(document.getElementById(id).value);
  return namberValue;
}

function valueNumber(id) {
  const namberValue = document.getElementById(id);
  const value = namberValue.value;
  return valueNumber;
}
// trogline fucture


const savePin = 1234;

document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const bank = valueNumber("add_bank");
    const acount = document.getElementById("add_bank_acount").value;
    const amount = inputValueNumber("add_amount");
    const pin = inputValueNumber("add_pin");
    if (acount.length < 11) {
      alert("provide valid acount namber");
      return;
    }
    if (pin !== savePin) {
      alert("pin thik kor");
      return;
    }

    const totalBalance = parseInt(document.getElementById("balance").innerText);

    const totalNewAmount = amount + totalBalance;
    document.getElementById("balance").innerText = totalNewAmount;
  });

//   cas OUt fucter
document
  .getElementById("cashout_money_btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const caseoutAmount = inputValueNumber("cashout_amount");

    const totalAmount = parseInt(document.getElementById("balance").innerText);
    const avabaleBalance = totalAmount - caseoutAmount;
    document.getElementById("balance").innerText = avabaleBalance;
  });

//   trogline fucture
document.getElementById("add_money_btn").addEventListener("click", function () {
  document.getElementById("cashout_from").style.display = "none";
  document.getElementById("add_money_form").style.display = "block";
 
});
document
  .getElementById("add_cashout_btn")
  .addEventListener("click", function () {
    document.getElementById("add_money_form").style.display = "none";
    document.getElementById("cashout_from").style.display = "block";
  });
