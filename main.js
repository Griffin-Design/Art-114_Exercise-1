 /* This code switches between dark and light modes by tracking and toggling the dark-mode class */
        
        let isDarkMode = false;

        function toggleTheme() {
            isDarkMode = !isDarkMode;
            const button = document.getElementById("themeButton");
            
            if (isDarkMode) {
                document.body.classList.add("dark-mode");
                button.textContent = "Day";
                button.style.backgroundColor = "#2196F3";
            } else {
                document.body.classList.remove("dark-mode");
                button.textContent = "Night";
                button.style.backgroundColor = "#4CAF50";
            }
        }   
