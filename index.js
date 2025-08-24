document
  .getElementById("login_btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const mobileNumber = 01902078463;
    const pinNumber = 1234;

    const mobileNumberValue = document.getElementById("mobile_number").value;
    const mobileNumberValueConvater = parseInt(mobileNumberValue);

    const pinNumberValue = document.getElementById("pin_number").value;
    const pinNumberValueConvater = parseInt(pinNumberValue);
    if (
      (mobileNumberValueConvater === mobileNumber) &
      (pinNumberValueConvater === pinNumber)
    ) {
      window.location.href = "./home.html";
    } else {
      alert("vag");
    }
  });
