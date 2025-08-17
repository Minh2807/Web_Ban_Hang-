//cuộn thay đổi header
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

//phần cuộn ảnh 
const imgPosition = document.querySelectorAll(".aspect-ratio-169 img") // chọn tất cả phần tử trong class
const imgContainer = document.querySelector('.aspect-ratio-169')
const dotItem = document.querySelectorAll(".dot")
let imageNumber = imgPosition.length
let index = 0;
//console.log(imgPosition) // hiển thị
//forEach là một hàm dùng để lặp qua từng phần tử trong danh sách (NodeList)
imgPosition.forEach(function(image,index){
    image.style.left = index*100 + "%" //style.left để di chuyển theo trục ngang và sẽ được đẩy sang phải 100% chiều rộng 
    dotItem[index].addEventListener("click" , function(){
        slider(index)
    })
}) 
function imgSlide(){
    index++;
    console.log(index)
    if(index>= imageNumber){index=0}
    slider(index)
}
function slider(index){
    imgContainer.style.left = "-" + index*100 + "%"
    const dotAcive = document.querySelector('.active')
    dotAcive.classList.remove("active")
    dotItem[index].classList.add("active")
}
setInterval(imgSlide,5000)
