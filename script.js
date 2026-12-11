
document.getElementById("greetings").textContent = "Welcome to my Portfolio";


const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function(){
    document.body.classList.toggle("dark-theme");
            if (document.body.classList.contains("dark-theme")){
                document.getElementById("theme-toggle").textContent = "Light"
            }
            else{
                document.getElementById("theme-toggle").textContent = "Dark"
            }
 
});