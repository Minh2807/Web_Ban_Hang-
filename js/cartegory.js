const header = document.querySelector("header")
window.addEventListener("scroll" ,function(){
    let x = window.pageYOffset
    if(x > 0 ){
        header.classList.add("sticky")
    }
    else{
        header.classList.remove("sticky")
    }
})

const itemslideBar = document.querySelectorAll(".cartegory-left-li")
itemslideBar.forEach(function(menu , index){
    menu.addEventListener("click",function(){
        menu.classList.toggle("block")
    })
})