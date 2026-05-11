const inPut = document.querySelector('.input')
const btn = document.querySelector('.btn')
const todoList = document.querySelector('.todolist')

btn.addEventListener('click', () => {
    const inputBox = inPut.value 

    if(inputBox.length <= 3) {
        alert("You fool write something")
        return false;
    }
    
    const li = document.createElement('li')
    const pTag = document.createElement('p')
    pTag.innerHTML = inputBox 
    li.appendChild(pTag);
    todoList.appendChild(li)
    inPut.value = ""
})