// 通过querySelector方法，获取html中的第一个 <img> 标签
// <img
//   src="images/cat.jpg"
//   alt="The Firefox logo: a flaming fox surrounding the Earth."
// />
const myImage = document.querySelector("img");

//myImage.onclick，用户点击myImage即点击img图片时，之后后续匿名函数内容：() => {...}
//myImage.getAttribute("src")：通过getAttribute方法，获取img标签中的src属性值
// 判断src路径是否符合，通过更改路径，实现切换图片
myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/cat.jpg") {
    myImage.setAttribute("src", "images/dog.jpg");
  } else {
    myImage.setAttribute("src", "images/cat.jpg");
  }
};

// 从html中获取button和h1标签
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

// 定义setUserName函数：用于设置用户名
// prompt()：弹出对话框，提示用户输入内容
// 若用户未输入内容（为null值，返回false,!false为true），则递归调用setUserName函数，直到用户输入内容为止
// localStorage.setItem()：将用户名存储在本地存储中(一个名为name的键，值为用户输入的用户名)
// myHeading.textContent：设置h1标签的文本内容
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName); //本地存储作用
    myHeading.textContent = `Mozilla is cool, ${myName}`;
  }
}

// 检查本地存储中是否已有用户名
// 若没有，调用setUserName函数，设置用户名
// 若有，从本地存储中获取用户名，并设置h1标签文本内容
// if (!localStorage.getItem("name")) {
//   setUserName();
// } else {
//   const storedName = localStorage.getItem("name");
//   myHeading.textContent = `Mozilla is cool, ${storedName}`;
// }

myButton.onclick = () => {
  setUserName();
};
