
var popupOverlay = document.querySelector(".popup-overlay")
var popupBox = document.querySelector(".popup-box")
var addPopupButton = document.getElementById("add-popup-button")

var cancelButton = document.getElementById("cancel-popup")

var container = document.querySelector(".container")
var addBookButton = document.getElementById("add-book")

var bookTitleInput = document.getElementById("book-title-input")
var bookAuthorInput = document.getElementById("book-author-input")
var bookDescriptionInput = document.getElementById("book-description-input")


addPopupButton.addEventListener("click", function() {
    popupOverlay.style.display = "block"
    popupBox.style.display = "block"
})


cancelButton.addEventListener("click", function(event) {
    event.preventDefault()
    popupOverlay.style.display = "none"
    popupBox.style.display = "none"
})



addBookButton.addEventListener("click", function(event) {
    event.preventDefault()

    if(bookTitleInput.value === "" || bookAuthorInput.value === "" || bookDescriptionInput.value === ""){
        alert("Please fill all fields")
        return
    }

    var div = document.createElement("div")
    div.setAttribute("class", "book-container")

        div.innerHTML = `

        <h2>${bookTitleInput.value}</h2>
        <h5>${bookAuthorInput.value}</h5>
        <p>${bookDescriptionInput.value}</p>
        <button onclick="deletebook(event)">DELETE</button>
        <button onclick="editBook(event)">EDIT</button>
    `

    container.append(div)

     bookTitleInput.value = ""
    bookAuthorInput.value = ""
    bookDescriptionInput.value = ""

    popupOverlay.style.display = "none"
    popupBox.style.display = "none"
})



function deletebook(event) {
    event.target.parentElement.remove()
}



function editBook(event) {
    let book = event.target.parentElement

    let title = book.querySelector("h2").textContent
    let author = book.querySelector("h5").textContent
    let desc = book.querySelector("p").textContent

    
    document.getElementById("book-title-input").value = title
    document.getElementById("book-author-input").value = author
    document.getElementById("book-description-input").value = desc

    popupOverlay.style.display = "block"
    popupBox.style.display = "block"

    
    book.remove()
}