const myImg = document.querySelector("img");

myImg.onclick = () => {
	const mySrc = myImg.getAttribute("src");
	if (mySrc === "images/blender-test.png") {
		myImg.setAttribute("src", "images/blender-cc.png");
	} else {
		myImg.setAttribute("src", "images/blender-test.png");
	}
};

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName(){
	const myName = prompt("Please enter your name.");
	if (!myName){
		setUserName();
	} else {
		localStorage.setItem("name", myName);
		myHeading.textContent = `🚧 Under Construction 🚧\n${myName}`;
	}
}
if (!localStorage.getItem("name")) {
	setUserName();
} else {
	const storedName = localStorage.getItem("name");
	myHeading.textContent = `🚧 Under Construction 🚧\n${storedName}`;
}

myButton.onclick = () => {
	setUserName();
};