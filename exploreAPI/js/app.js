function  dataload2(){
     fetch('https://jsonplaceholder.typicode.com/todos/1')
     .then(res=>res.json())
     .then(data=>console.log(data))
}
function user(){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(res=>res.json())
    .then(data=> displayusers2(data))
}
function displayusers2(data){
    const ul=document.getElementById('user-list');
    
     data.forEach(user => {
    const li =document.createElement('li');
    li.innerText=user.name;
    ul.appendChild(li);
     });

}