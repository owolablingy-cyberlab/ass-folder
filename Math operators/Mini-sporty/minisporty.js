
        let secretCode = Math.floor(Math.random() * 10) + 1;

        
        let attempts = 0;
        const maxLives = 5; 

        function playGame() {
            
            let inputField = document.getElementById("user-guess");
            let messageText = document.getElementById("message");
            let attemptText = document.getElementById("attempt-count");
            let button = document.getElementById("btn");
        
            
            let userNumber = Number(inputField.value);

            
            if (userNumber === 0) {
                messageText.innerHTML = " Please enter a valid number!";
                messageText.style.color = "red";
                return; }

        
            attempts = attempts + 1;
            attemptText.innerHTML = attempts; 

            
            if (userNumber === secretCode) {
            
                messageText.innerHTML = "🎉 CORRECT! You opened the vault!";
                messageText.style.color = "green";
                button.disabled = true; 
                button.innerText = "Unlocked";

            } else if (attempts >= maxLives) {
                
                messageText.innerHTML = " GAME OVER! The code was " + secretCode;
                messageText.style.color = "red";
                button.disabled = true; 
                button.innerText = "Locked";

            } else if (userNumber > secretCode) {
                
                messageText.innerHTML = "Too High! Try lower figure.";
                messageText.style.color = "purple";

            } else if (userNumber < secretCode) {
                
                messageText.innerHTML = " Too Low! Try higher figure.";
                messageText.style.color = "purple";
            }
        }