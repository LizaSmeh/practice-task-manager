let name = "liza";
let age = 10;
let subscription = "free";
let lastLogin = 2;

let validateAge = function (age) {
  return typeof age === "number" && age > 0;
};
console.log(validateAge(age));
function validateName(name) {
  return name !== "";
}
console.log(validateName(name));
let validateSubscription = (subscription) => {
  switch (subscription) {
    case "free":
    case "basic":
    case "premium":
      return true;
    default:
      return false;
  }
};

console.log(validateSubscription(subscription));

const getTimeOfDay = (time) => {
  if (time <= 11 && time >= 5) {
    return "утро";
  } else if (time <= 17 && time >= 12) {
    return "день";
  } else if (time <= 21 && time >= 18) {
    return "вечер";
  } else {
    return "ночь";
  }
};

console.log(getTimeOfDay(lastLogin));

const getAccessLevel = function getAccessLevel(level) {
  switch (level) {
    case "premium":
      return "Полный доступ";
    case "basic":
      return "Ограниченный доступ";

    default:
      return "Доступ только к бесплатному контенту";
  }
};

console.log(getAccessLevel(subscription));
function displayUserInfo(name, age, timeOfDay, accessLevel) {
  return `Привет, ${name}! Вам  ${age} лет.Сейчас  ${timeOfDay}. Уровень доступа:  ${accessLevel}.`;
}
console.log(
  displayUserInfo(
    name,
    age,
    getTimeOfDay(lastLogin),
    getAccessLevel(subscription),
  ),
);
