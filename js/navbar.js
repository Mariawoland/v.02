function openTab(){
    document.getElementById("tab").classList.remove("-translate-y-[100vh]");
    document.getElementById("tab").classList.add("duration-300");
    document.getElementById("tab").classList.add("ease-in");
}

function closeTab(){
    document.getElementById("tab").classList.add("-translate-y-[100vh]");
    document.getElementById("tab").classList.add("duration-300");
    document.getElementById("tab").classList.add("ease-in");
}