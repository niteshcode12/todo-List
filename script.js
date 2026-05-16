const inPut = document.querySelector('.input')
const btn = document.querySelector('.btn')
const todoList = document.querySelector('.todolist')
let upDate = null;

btn.addEventListener('click', () => {
    const inputBox = inPut.value 

    if(inputBox.length <= 3) {
        alert("You fool write something")
        return false;

    }
    if (btn.innerText === 'Add') {

    //*creating list and paragraph tag

    const li = document.createElement('li')
    const pTag = document.createElement('p')
    pTag.innerHTML = inputBox 
    li.appendChild(pTag);
    
    todoList.appendChild(li)
    inPut.value = ""

    //*creating done buttons
    const doneBtn = document.createElement('button')
    doneBtn.innerText = "Done"
    li.appendChild(doneBtn)
    
    //*creating edit buttons
    const editBtn = document.createElement('button')
    editBtn.innerText = "Edit"
    li.appendChild(editBtn)

    //*creating delet buttons
    const delBtn = document.createElement('button')
    delBtn.innerText = "Del"
    li.appendChild(delBtn)

    saveTodos();

    } else if (btn.innerText === 'Update') {
        
        upDate.innerText = inputBox
      
        
        btn.innerText = 'Add';
        inPut.value = "";
        upDate = null;
        saveTodos();
    }

    

    
    


})

todoList.addEventListener('click', (e) => {

    const parentli = e.target.parentElement

    //*Del button functionally

    if (e.target.innerText === 'Del') {
        todoList.removeChild(e.target.parentElement)
        saveTodos();
    }

    //*Edit button functionally

    if (e.target.innerText === 'Edit') {
       const taskText = parentli.querySelector('p')
        inPut.value = taskText.innerText
        inPut.focus();
        btn.innerText = 'Update'

        upDate = taskText;

        saveTodos();
    

    }

    //*Done button functionally
    
    if (e.target.innerText === 'Done') {

        parentli.querySelector('p').style.textDecoration = 'line-through'

        saveTodos();

    }

})


const saveTodos = () => {
    let todos = []

    todoList.querySelectorAll('li').forEach((li) => {
        const store = li.querySelector('p').innerText;
        const complete = li.querySelector('p').style.textDecoration === 'line-through'

        todos.push({
            Todos: store,
            done: complete
        })

    })
   
    localStorage.setItem("Todos", JSON.stringify(todos));

}

const renDer = () => {
    const data = localStorage.getItem('Todos')
    if (!data) return

    const savedTodos = JSON.parse(data);

    savedTodos.forEach(todo => {
        // 1. Create the LI and P tag
        const li = document.createElement('li');
        const pTag = document.createElement('p');
        pTag.innerText = todo.Todos; 
        
        // 2. Apply the "done" styling if it was saved as true
        if (todo.done) {
            pTag.style.textDecoration = 'line-through';
        }

        li.appendChild(pTag);

        // 3. Re-create the buttons (exactly like in your click event)
        const doneBtn = document.createElement('button');
        doneBtn.innerText = "Done";
        li.appendChild(doneBtn);

        const editBtn = document.createElement('button');
        editBtn.innerText = "Edit";
        li.appendChild(editBtn);

        const delBtn = document.createElement('button');
        delBtn.innerText = "Del";
        li.appendChild(delBtn);

        // 4. Add it to the list on the screen
        todoList.appendChild(li);
    });
};
 renDer();

