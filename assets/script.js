const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	},
]

let index = 0

const imageURL = document.getElementById("image")
const leftArrow = document.getElementById("leftArrow")
const rightArrow = document.getElementById("rightArrow")

leftArrow.addEventListener("click", function (e) {
  index--

  if (index < 0) {
    index = slides.length - 1
  }

  imageURL.src = "./assets/images/slideshow/" + slides[index].image
   updateDots()
})

rightArrow.addEventListener("click", function (e) {
  index++

  if (index >= slides.length) {
    index = 0
  }

  imageURL.src = "./assets/images/slideshow/" + slides[index].image
   updateDots()
})

let dots = document.querySelector(".dots")
let dotsArray = []

slides.forEach((element, i) => {
  const newDot = document.createElement("span")
  newDot.classList.add("dot")

  if (i === 0) {
    newDot.classList.add("dot_selected")
  }

  dots.appendChild(newDot)
  dotsArray.push(newDot)
})

function updateDots() {
  dotsArray.forEach(dot => {
    dot.classList.remove("dot_selected")
  })

  dotsArray[index].classList.add("dot_selected")
}

