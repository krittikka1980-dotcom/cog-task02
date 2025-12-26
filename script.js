/* Button color change */
const colorBtn = document.getElementById("colorBtn");

colorBtn.addEventListener("click", () => {
    colorBtn.style.backgroundColor = "#22c55e";
});

/* Time-based greeting */
function showGreeting() {
    const hour = new Date().getHours();
    let message = "";

    if (hour < 12) {
        message = "Good Morning";
    } else if (hour < 18) {
        message = "Good Afternoon";
    } else {
        message = "Good Evening";
    }

    alert(message);
}

/* Calculator */
function addNumbers() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);

    if (isNaN(n1) || isNaN(n2)) {
        document.getElementById("result").innerText =
            "Please enter valid numbers";
        return;
    }

    document.getElementById("result").innerText =
        "Result: " + (n1 + n2);
}

/* Background theme change */
let theme = 0;

function changeTheme() {
    const themes = [
        "linear-gradient(145deg, #1f1c2c, #2a2740)",
        "linear-gradient(145deg, #0f2027, #203a43)",
        "linear-gradient(145deg, #232526, #414345)"
    ];

    theme = (theme + 1) % themes.length;
    document.body.style.background = themes[theme];
}

