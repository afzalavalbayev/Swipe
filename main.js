const toggle = document.getElementById("toggle");

document.body.style.transition = "background-color 0.4s ease";

function enableDark() {
    document.body.style.backgroundColor = "black";
    const navlink = document.querySelectorAll(".nav_link");
    if(navlink) 
        navlink.forEach(link => link.style.color = 'white');
        navlink.style.transition = "background-color 0.4s ease";
    localStorage.setItem("theme", "dark");
}

function disableDark() {
    document.body.style.backgroundColor = "";
    localStorage.setItem("theme", "light");
}

if (localStorage.getItem("theme") === "dark") {
    toggle.checked = true;
    enableDark();
}

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        enableDark();
    } else {
        disableDark();
    }
});
