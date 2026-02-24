const inputBirtdate = document.getElementById('birthdate');
const calculateBtn = document.getElementById('btn');
const result = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
  if (inputBirtdate.value === '') {
    alert('Please input birthdate');
  } else {
    const oldDate = new Date(inputBirtdate.value);
    const userBirthYear = oldDate.getFullYear();

    const curDate = new Date();
    const userCurrYear = curDate.getFullYear();

    const age = userCurrYear - userBirthYear;
    if (age < 18) {
      alert(
        `Wow your ar less then 18 and ${(result.innerHTML = `Your age is ${age}`)}`,
      );
    } else {
      result.innerHTML = ` Your age is ${age}`;
    }
  }
});
