// let popUpEle = document.querySelector(".popup"),
//     popupKeys = document.querySelectorAll("#Gallery .item i");
//     popupClose = popUpEle.querySelector(".close")


// popupKeys.forEach(function (popupKey) {
//     popupKey.addEventListener("click", function () {
//         popUpEle.classList.add("show")
//     });
// });

// popupClose.addEventListener("click", function () {
//     popUpEle.classList.remove("show");
// });

// popupClose.onclick = function ("click", function (){
//     popUpEle.classList.remove("show");

// }); 


let popUpEle = document.querySelector(".popup"),
    popupKeys = document.querySelectorAll("#Gallery .item i"),
    popupClose = popUpEle.querySelector(".close"),
    popupImg = popUpEle.querySelector("img"),
    currentImgIndex,
    popupIndicators = popUpEle.querySelectorAll(".indicators li");  // Added semicolon

    function togglePopup() {
        popUpEle.classList.toggle("show");
    }


popupKeys.forEach(function (popupKey) {
    popupKey.addEventListener("click", function (e) {
        let currentImgSrc = popupKey.parentElement.previousElementSibling;
            currentImgSrc = currentImgEle.getAttibute("src");
            currentImgIndex = currentImgEle.dataset.index;
    
    document.querySelector(".indicators ul li.active").classList.remove("active");

    popupIndicators[currentImgIndex].classList.add("active");

        popupImg.setAttribute("src", currentImgSrc);
            togglePopup();
    });
});

popUpEle.addEventListener("click",togglePopup);

popUpEle.addEventListener("click",togglePopup);

popUpEle.querySelector(".box").addEventListener("click", function(e) {
    e.stopPropagation();
})
