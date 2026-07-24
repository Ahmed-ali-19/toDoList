let add = document.getElementById('add');
let table = document.getElementById('table');
let input = document.getElementById('input');
let category = document.getElementById('select_category');
let circ = document.getElementById('circ')
let edit = document.getElementById('edit')
let after = document.getElementById('after')

let tasks = [];

if (localStorage.tasks != null) {
    tasks = JSON.parse(localStorage.tasks);
}


add.onclick = function () {

    if (mood == "create") {

          if (input.value != '' && category.value != '') {

         let task = {
        title: input.value,
        category: category.value,
        completed: false,
        

    };

    tasks.push(task);
    

    localStorage.setItem("tasks", JSON.stringify(tasks));
            input.value = '';
            category.value = '';


    }
    

  
            

    showData()

    }  

    else {

        tasks[temp] = {
    title: input.value,
    category: category.value,
    completed: false,

};


    add.innerHTML = `<i class="fa-solid fa-plus"></i> Add`;
    add.style.background = '#3537b8';

    mood = "create";

   input.value = '';
   category.value = '';

showData()

    }

    funcAfter();
}

showData();


function showData() {

    let table = '';

    for (let i = 0; i < tasks.length; i++) {

        table += `
            <tr>
                <td> <i onclick="remove(${i})" class="fa-regular fa-circle"></i> ${tasks[i].title}</td>
                <td>${tasks[i].category}</td>
                <td>
                    <button id = "edit" onclick = "funcEdit(${i})">   <i class="fa-regular fa-pen-to-square"></i></button>
                    <button id = "delete" onclick = "funcDelete(${i})" > <i class="fa-solid fa-delete-left"></i></button>
                </td>
            </tr>
        `;

    }

        document.getElementById('tbody').innerHTML = table;

}

function remove(i){
    tasks.splice(i,1);
        localStorage.setItem("tasks", JSON.stringify(tasks));

    showData();
    funcAfter();

}

let mood = "create";
let temp;


function funcEdit(i) {

    input.value = tasks[i].title;
    category.value = tasks[i].category;

     mood = "update";
    temp = i;

    add.innerHTML = `<i class="fa-regular fa-pen-to-square"></i> Edit`;
    add.style.background = '#22c55e';


 scroll ({
    top:0,
    behavior:"smooth",
    
    }) 
    
}



function funcDelete(i) {

    tasks.splice(i,1);
        localStorage.setItem("tasks", JSON.stringify(tasks));
funcAfter();
    showData();

}

function funcAfter () {
    after.innerHTML = `you have <span> ${tasks.length} </span> remaining`;
}

funcAfter();

function workTask() {

    let table = '';

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].category == "Work") {

            table += table += `
<tr>
    <td>${tasks[i].title}</td>
    <td>${tasks[i].category}</td>
    <td>
        <button id = "edit" > <i class="fa-regular fa-pen-to-square"></i></button>
        <button id = "delete" > <i class="fa-solid fa-delete-left"></i></button>
    </td>
</tr>
`;


}

 document.getElementById('tbody').innerHTML = table;

}

}



function personalTask() {

    let table = '';

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].category == "personal") {

            table += table += `
<tr>
    <td>${tasks[i].title}</td>
    <td>${tasks[i].category}</td>
    <td>
        <button id = "edit" > <i class="fa-regular fa-pen-to-square"> </i></button>
        <button id = "delete" > <i class="fa-solid fa-delete-left"> </button>
    </td>
</tr>
`;


}

 document.getElementById('tbody').innerHTML = table;

}

}

function shoppingTask() {

    let table = '';

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].category == "Shopping") {

            table +=  `
<tr>
    <td>${tasks[i].title}</td>
    <td>${tasks[i].category}</td>
    <td>
        <button id = "edit" > <i class="fa-regular fa-pen-to-square"> </i></button>
        <button id="delete"> <i class="fa-solid fa-delete-left"></i> </button>    
</td>
</tr>
`;


}

 document.getElementById('tbody').innerHTML = table;

}

}


function studyTask() {

    let table = '';

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].category == "Study") {

            table +=  `
<tr>
    <td>${tasks[i].title}</td>
    <td>${tasks[i].category}</td>
    <td>
        <button id = "edit" > <i class="fa-regular fa-pen-to-square"> </i></button>
        <button id="delete"> <i class="fa-solid fa-delete-left"></i> </button>    
</td>
</tr>
`;


}

 document.getElementById('tbody').innerHTML = table;

}

}

function otherTask() {

    let table = '';

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].category == "other") {

            table +=  `
<tr>
    <td>${tasks[i].title}</td>
    <td>${tasks[i].category}</td>
    <td>
        <button id = "edit" > <i class="fa-regular fa-pen-to-square"> </i></button>
        <button id="delete"> <i class="fa-solid fa-delete-left"></i> </button>    
</td>
</tr>
`;


}

 document.getElementById('tbody').innerHTML = table;

}

}

function allTask() {
    showData();
}


function changeMood() {

    

}
