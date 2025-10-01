const isEven = (number) => {
  return number % 2 === 0;
};
console.log(isEven(25));

const countVowels = (string) => {
  const arr = string.split("");
  let count = 0;
  for (let char of arr) {
    if (char.match(/[aeiouAEIOU]/)) {
      count++;
    }
  }
  return count;
};
console.log(countVowels("nimrashafi"));

const reverseString = (string) => {
  return string.split("").reverse().join("");
};
console.log(reverseString("nimra"));

const findMax = (arr) => {
  return arr.sort((a, b) => b - a)[0];
};
console.log(findMax([1, 23, 4, 16, 7, 8]));

const isPalindrome = (string) => {
  let reversed = string.split("").reverse().join("");
  return string === reversed
    ? "string is palindrome"
    : "string is not palindrome";
};
console.log(isPalindrome("nimra"));

const factorial = (number) => {
  let fac = 1;
  for (let i = number; i > 0; i--) {
    fac *= i;
  }
  return fac;
};
console.log(factorial(4));

const removeDuplicates = (arr) => [...new Set(arr)];
console.log(removeDuplicates([1, 4, 2, 5, 3, 4, 2, 7]));

const sumArray = (arr) => arr.reduce((sum, num) => sum + num, 0);
console.log(sumArray([1, 3, 2]));

const sortArray = (arr) => arr.sort((a, b) => a - b);
console.log(sortArray([3, 5, 2, 74, 7, 26, 83, 5, 1]));

const stringLength = (string) => string.length;
console.log(stringLength("shafi"));

const toUppercase = (string) => string.toUpperCase();
console.log(toUppercase("shafi"));

const capitalizeFirstLetters = (string) => {
  return string
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
console.log(capitalizeFirstLetters("nimra shafi"));

const mergeArrays = (arr1, arr2) => [...arr1, ...arr2];
console.log(mergeArrays([1, 2, 3], [4, 5, 6]));

const isPrime = (number) => {
  if (number <= 1) return false;
  if (number === 2) return true;
  for (let i = 2; i < number; i++) {
    if (number % i === 0) return false;
  }
  return true;
};
console.log(isPrime(4));

const countWords = (string) => string.trim().split(/\s+/).length;
console.log(countWords("nimra shafi is here"));

const arrayContains = (arr, value) => arr.includes(value);
console.log(arrayContains(["nimra", "shafi"], "nimra"));

const uniqueElements = (arr) => [...new Set(arr)];
console.log(uniqueElements(["nim", "shafi", "nim", "abc"]));

const flattenArray = (arr) => arr.flat();
console.log(flattenArray([12, 45, [23, 4, 3, 56, 7]]));

const repeatString = (string, num) => string.repeat(num);
console.log(repeatString("shafi", 7));

const getRandomInt = (num1, num2) => {
  return Math.floor(Math.random() * (num2 - num1 + 1)) + num1;
};
console.log(getRandomInt(2, 4));

const average = (arr) => arr.reduce((sum, val) => sum + val, 0) / arr.length;
console.log(average([2, 3, 5, 1, 7, 8, 4]));

const removeSpaces = (string) => string.replace(/\s+/g, "");
console.log(removeSpaces("nimra shafi"));

const difference = (arr) => Math.max(...arr) - Math.min(...arr);
console.log(difference([3, 4, 20, 5, 62, 13, 6]));

const shuffledArray = (arr) => {
  let copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
console.log(shuffledArray([1, 2, 3, 4, 5]));

const longestWord = (string) => {
  return string
    .split(" ")
    .reduce(
      (longest, word) => (word.length > longest.length ? word : longest),
      ""
    );
};
console.log(longestWord("nimras shafi khannnn"));

const countDown = (num) => {
  for (let i = num; i >= 0; i--) console.log(i);
};
countDown(7);

const firstNonRepeatingChar = (string) => {
  const freq = {};
  for (let char of string) {
    freq[char] = (freq[char] || 0) + 1;
  }
  for (let char of string) {
    if (freq[char] === 1) return char;
  }
  return null;
};
console.log(firstNonRepeatingChar("nimraa"));

const toTitleCase = (str) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
console.log(toTitleCase("this is a title case"));

const removeElement = (arr, ele) => arr.filter((e) => e !== ele);
console.log(removeElement([1, 4, 5, 644, 73, 46], 5));

const swap = () => {
  let variable1 = 5,
    variable2 = 1;
  [variable1, variable2] = [variable2, variable1];
  return [variable1, variable2];
};
console.log(swap());

const countOccurrences = (arr) => {
  const count = {};
  for (let ele of arr) {
    count[ele] = (count[ele] || 0) + 1;
  }
  return count;
};
console.log(countOccurrences([2, 4, 5, 1, 2, 4, 5, 2, 6, 8, 1]));

const mostFrequent = (arr) => {
  const count = {};
  let maxKey = "",
    maxValue = 0;
  for (let ele of arr) {
    count[ele] = (count[ele] || 0) + 1;
    if (count[ele] > maxValue) {
      maxKey = ele;
      maxValue = count[ele];
    }
  }
  return { maxKey, maxValue };
};
console.log(mostFrequent([2, 4, 5, 1, 2, 4, 5, 2, 6, 8, 1, 8, 8, 8, 8]));

const combineStrings = (string1, string2) => `${string1} ${string2}`;
console.log(combineStrings("nimra", "shafi"));

const randomColor = () => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
};
console.log(randomColor());

const sumOfDigits = (num) => {
  return num
    .toString()
    .split("")
    .reduce((sum, d) => sum + Number(d), 0);
};
console.log(sumOfDigits(234));

const findIndex = (arr) => {
  const index = {};
  for (let i = 0; i < arr.length; i++) {
    if (index[arr[i]] === undefined) {
      index[arr[i]] = i;
    }
  }
  return index;
};
console.log(findIndex([2, 4, 6, 2, 8, 5]));

const shuffleString = (string) => {
  let arr = string.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
};
console.log(shuffleString("nimra"));

const secondLargest = (arr) => {
  let sort = [...new Set(arr)].sort((a, b) => b - a);
  return sort[1];
};
console.log(secondLargest([2, 4, 5, 6, 1, 61, 74, 3]));

const stringToArray = (string) => string.split(" ");
console.log(stringToArray("nimra shafi ahmed"));

const mergeSortedArrays = (arr1, arr2) => {
  let merged = [...arr1, ...arr2];
  let sorted = merged.sort((a, b) => a - b);
  return [...new Set(sorted)];
};
console.log(
  mergeSortedArrays([3, 2, 5, 1, 7], [32, 5, 1, 4, 3, 55, 63, 3, 76])
);

const sumPositiveNumbers = (arr) => {
  let sum = 0;
  for (let ele of arr) {
    if (ele > 0) {
      sum += ele;
    }
  }
  return sum;
};
console.log(sumPositiveNumbers([2, 4, -3, 56, 7, 1]));

const extractDomain = (url) => {
  let strings = "";
  const parts = url.split(".");
  return parts.slice(-2).join(".");
};
console.log(extractDomain("www.google.com"));

const sumEvenNumbers = (arr) => {
  let sum = 0;
  for (let ele of arr) {
    if (ele % 2 === 0) {
      sum += ele;
    }
  }
  return sum;
};
console.log(sumEvenNumbers([2, 4, -3, 56, 7, 1]));

const getDayOfWeek = () => {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const date = new Date();
  return days[date.getDay()];
};

console.log(getDayOfWeek());

const largestEvenNumber = (arr) => {
  let even = [];
  for (let ele of arr) {
    if (ele % 2 === 0) {
      even.push(ele);
    }
  }
  let sorted = even.sort((a, b) => b - a);
  return sorted[0];
};
console.log(largestEvenNumber([22, 43, 1, 4, 5, 67, 6, 46, 9, 33]));

const mergeObjects = (obj1, obj2) => {
  return { ...obj1, ...obj2 };
};

console.log(mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 }));

const capitalizeFirstLetter = (string) => {
  return string
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

console.log(capitalizeFirstLetter("nimra shafi"));

const randomInteger = (val1, val2) => {
  let range = Math.random() * (val2 - val1 + 1) + val1;
  return Math.floor(range);
};
console.log(randomInteger(4, 8));

const uniqueArray = (arr) => {
  return new Set(arr);
};
console.log(uniqueArray([2, 4, 25, 4, 3, 22]));

const isAnagram = () => {};

const removeVowels = (string) => {
  let arr = string.split("");
  let removeDup = "";
  for (let ele of arr) {
    if (!ele.match(/[aeiouAEIOU]/)) {
      removeDup += ele;
    }
  }
  return removeDup;
};
console.log(removeVowels("nimra shafi"));

const getAge = (birthYear) => {
  const currentYear = new Date().getFullYear();
  return currentYear - birthYear;
};

console.log(getAge(2001));

const findMissingNumber = (arr) => {
  let sortedArr = arr.sort((a, b) => a - b);
  let missing = [];

  for (let i = 0; i < sortedArr.length - 1; i++) {
    if (sortedArr[i + 1] !== sortedArr[i] + 1) {
      for (let j = sortedArr[i] + 1; j < sortedArr[i + 1]; j++) {
        missing.push(j);
      }
    }
  }

  return missing;
};

console.log(findMissingNumber([3, 7, 1, 2, 8, 4]));

const countUppercase = (string) => {
  let arr = string.split("");
  let upper = [];
  for (let ele of arr) {
    if (ele.match(/[A-Z]/)) {
      upper.push(ele);
    }
  }
  return upper.length;
};
console.log(countUppercase("NimraS"));

const validateEmail = () => {};

const toggleNavbar = () => {
  let toggle = document.getElementsByClassName("navToggle")[0];
  let tog = document.getElementsByClassName("tog");
  if (toggle.style.display === "none") {
    toggle.style.display = "flex";
  } else {
    toggle.style.display = "none";
  }
};

const submitForm = (event) => {
  event.preventDefault();
  let name = document.querySelector(".name").value.trim();
  let password = document.querySelector(".password").value.trim();
  if (name === "") {
    alert("Kindly enter name");
  } else if (password === "") {
    alert("Kindly enter password");
  } else {
    alert("form submited");
  }
};

const addToCart = () => {
  let item = document.querySelector(".item");
  let curentCount = parseInt(item.textContent.replace("Quantity ", ""));
  curentCount++;
  item.textContent = "Quantity " + curentCount;
};

const searchProducts = () => {
  let product = ["Mobile", "laptop", "PC", "mouse", "Keyboard"];
  console.log(product);
  let search = document.querySelector(".search").value;
  let products = document.querySelector(".products");
  products.innerHTML = "";
  console.log(search);
  let SP = document.querySelector(".SP");
  let found = product.includes(search);
  SP.textContent = found
    ? `Search Product: ${search}`
    : "Search Product: Product not found";

  product.map((ele) => {
    let li = document.createElement("li");
    li.textContent = ele;
    products.appendChild(li);
  });
};

const sortByPrice = () => {
  let products = [
    { name: "Mobile", price: 500 },
    { name: "Laptop", price: 1200 },
    { name: "Mouse", price: 50 },
  ];
  return products.sort((a, b) => {
    return a.price - b.price;
  });
};
console.log(sortByPrice());

const highlightText = () => {
  let text = document.querySelector(".text").innerHTML;
  let arr = text.split(" ");
  arr[1] = `<span style="background-color: yellow">${arr[1]}</span>`;
  document.querySelector(".text").innerHTML = arr.join(" ");
  return text;
};
console.log(highlightText());

const validatePassword = (pass) => {
  let arr = pass.split("");
  let len = arr.length;
  let special = 0;
  for (let ele of arr) {
    if (ele.match(/[!@#$%^&*]/)) {
      special++;
    }
  }
  if (special > 1 && len > 8) {
    return "password is valid";
  } else {
    return "password is invalid";
  }
};
console.log(validatePassword("nima%98712"));

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const updateProfilePicture = () => {
  let upload = document.querySelector("#upload").files[0];
  let imgURl = URL.createObjectURL(upload);
  document.querySelector("#img").src = imgURl;
};

const validatePhoneNumber = (phoneNum) => {
  let len = phoneNum.length;
  if (isNaN(phoneNum) == false && len == 11) {
    return "phone number is valid";
  } else {
    return "phone number is invalid";
  }
};
console.log(validatePhoneNumber("01234563898"));

const getCurrentDateTime = () => {
  const d = new Date();

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = String(d.getFullYear()).slice(-2);

  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const seconds = String(d.getSeconds()).padStart(2, "0");

  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
};

console.log(getCurrentDateTime());

const generateRandomPassword = (length) => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+{}[]|:;<>,.?/~`";

  let allChar = chars + numbers + symbols;

  let password = " ";

  for (let i = 0; i < length; i++) {
    let randomPass = Math.floor(Math.random() * allChar.length);
    password += allChar[randomPass];
  }
  return password;
};

console.log(generateRandomPassword(100));

const rotateArray = (arr, steps) => {
  steps = steps % arr.length;
  const part1 = arr.slice(-steps);
  const part2 = arr.slice(0, arr.length - steps);
  return [...part1, ...part2];
};
console.log(rotateArray([1, 2, 3, 4, 5], 3));

const comparePasswords = (pass1, pass2) => {
  return pass1 === pass2;
};
console.log(comparePasswords("abc123", "abc123"));

const isAdult = (age) => {
  return age >= 18;
};
console.log(isAdult(20));

const concatStrings = (str1, str2) => {
  return str1 + str2;
};
console.log(concatStrings("Hello", "World"));

const greetUser = (name) => {
  return `Hello, ${name}!`;
};
console.log(greetUser("Shahzaib"));

const squareNumber = (num) => {
  return num * num;
};
console.log(squareNumber(5));

const countChars = (str) => {
  return str.length;
};
console.log(countChars("JavaScript"));

const isString = (input) => {
  return typeof input === "string";
};
console.log(isString("Hello"));
console.log(isString(123));

const findMin = (arr) => {
  return Math.min(...arr);
};
console.log(findMin([4, 1, 9, -3]));

const splitString = (str) => {
  return str.split("");
};
console.log(splitString("Hi"));

const removeLastElement = (arr) => {
  return arr.slice(0, -1);
};
console.log(removeLastElement([1, 2, 3, 4]));

const toggleCase = (str) => {
  return str
    .split("")
    .map((ch) =>
      ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()
    )
    .join("");
};
console.log(toggleCase("HeLLo"));

const countConsonants = (str) => {
  return (str.match(/[^aeiou\s\d\W]/gi) || []).length;
};
console.log(countConsonants("Hello World"));

const removeWhitespace = (str) => {
  return str.trim();
};
console.log(removeWhitespace("   spaced text   "));

const highlightSubstring = (str, sub) => {
  return str.replace(new RegExp(sub, "gi"), (match) => `**${match}**`);
};
console.log(highlightSubstring("JavaScript is great", "script"));

const formatCurrency = (num) => {
  return `$${num.toFixed(2)}`;
};
console.log(formatCurrency(1234.5));

const getElementById = (id) => {
  return document.getElementById(id);
};

const formatDate = (date) => {
  let year = date.getFullYear();
  let month = String(date.getMonth() + 1).padStart(2, "0");
  let day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
console.log(formatDate(new Date()));

const resizeElement = (elementId, width, height) => {
  let el = document.getElementById(elementId);
  if (el) {
    el.style.width = width + "px";
    el.style.height = height + "px";
  }
};

const flattenArrays = (arr) => {
  return arr.flat(Infinity);
};
console.log(flattenArrays([1, [2, [3, [4]]]]));
