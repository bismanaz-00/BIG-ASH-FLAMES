// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// SEARCH FILTER

const searchInput = document.querySelector(".search-box input");
const menuCards = document.querySelectorAll(".menu-card");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        let value = this.value.toLowerCase();

        menuCards.forEach(card => {

            let title = card.querySelector("h3").innerText.toLowerCase();

            if(title.includes(value)){
                card.style.display = "block";
            }
            else{
                card.style.display = "none";
            }

        });

    });

}