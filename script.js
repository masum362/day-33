// const clickBtn = document.getElementById("clickBtn");
// clickBtn.addEventListener('click',()=>{
//     console.log('clicked')
// })

// const listContainer = document.getElementById('list-container')
// const list = document.getElementById('list')
// const li = document.querySelectorAll('li')
// const addBtn = document.getElementById("addBtn");

// for (const singleLi of li) {
//     singleLi.addEventListener("click",(event)=>{
//         event.target.parentNode.removeChild(event.target)
//         // console.log(event.target.parentNode)
//     })
// }

// list.addEventListener("click",(event)=>{
//    list.removeChild(event.target)
// })


// let lowerValue = 7
// addBtn.addEventListener("click",()=>{
//     const newLi = document.createElement('li')
//     newLi.innerText = 7
//     lowerValue++
//     list.appendChild(newLi)
// })

// const body = document.querySelector('body')

// li2.addEventListener('click',function(event){
//     console.log('li clicked')
//     event.stopPropagation()
// })
// list.addEventListener('click',function(){
//     console.log('list clicked')
// })
// listContainer.addEventListener('click',function(){
//     console.log('list container clicked')
// })

// body.addEventListener('click',function(){
//     console.log('body clicked')
// })

// const nameInput = document.getElementById("name");
// const emailInput = document.getElementById("email");
// const phoneInput = document.getElementById("phone");
// const passwordInput = document.getElementById("password");
// const registerForm = document.getElementById("registerForm")

// let value = {
    
// };

// nameInput.addEventListener("change",()=>{
//     value.name = nameInput.value
// });
// emailInput.addEventListener("change",()=>{
//     value.email = emailInput.value
// });
// phoneInput.addEventListener("change",()=>{
//    value.phone= phoneInput.value
// });
// passwordInput.addEventListener("change",()=>{
//     value.password = passwordInput.value
// });

// registerForm.addEventListener("submit",(event)=>{
//     event.preventDefault()
//     console.log(value)
//     alert(value.name)
// })

const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    const data = {
        name:e.target.name.value,
        email:e.target.email.value,
        phone:e.target.phone.value,
        password:e.target.password.value
    }

})

