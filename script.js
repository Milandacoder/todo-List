function enterTask() {
    const input = document.getElementById("inputid")
    const inputvalue = input.value.trim()
    console.log(inputvalue) 

    if (inputvalue != "") {
        const list = document.createElement("li")
        list.textContent = inputvalue
        const ulist = document.getElementById("Lists")
        ulist.appendChild(list)
        input.value = ""

    } else {
        alert("Please fill in the input!!")
    } 
}