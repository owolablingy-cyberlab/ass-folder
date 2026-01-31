let isDarkMode = false; 

function changeMode() {
    let body = document.body;
    let btn = document.getElementById("mode-button");

    if (isDarkMode === false) {
        
        body.classList.add("dark-mode");
        btn.innerHTML = "Switch to Light Mode"; 
        isDarkMode = true; 
    } else {
        
        body.classList.remove("dark-mode");
        btn.innerHTML = "Switch to Dark Mode"; 
        isDarkMode = false; 
    }
}