document.addEventListener("DOMContentLoaded", () => {
  const titleId = document.querySelector("span")
  const text = document.querySelector(".box-text")
  const button = document.querySelector(".box-button")

  const getQuote = async () => {
    const response = await fetch("https://api.adviceslip.com/advice")
    const data = await response.json()

    titleId.textContent = data.slip.id
    text.textContent = data.slip.advice
  }

  getQuote()
  button.addEventListener("click", getQuote)
})