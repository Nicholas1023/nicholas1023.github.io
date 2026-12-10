function toggleDropdown(year) {
    if (document.getElementById(year).style.display == "block") {
        document.getElementById(year).style.display = "none";
        document.getElementById(`dropdown${year}`).dataset.icon = "angle-down";
    } else {
        document.getElementById(year).style.display = "block";
        document.getElementById(`dropdown${year}`).dataset.icon = "angle-up";
    }
}