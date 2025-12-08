function addMovie() {
    // alert("Hello World");
    // console.log("Hello World");
    var movieTitle = document.getElementById("inputTitle").value;
    var movieYear = document.getElementById("inputYear").value;
    var movieActors = document.getElementById("inputActors").value;
    if (movieTitle=="") {
        alert("Movie title cannot be empty");
        return;
    }
    if (movieYear=="") {
        alert("Movie year cannot be empty");
        return;
    }
    if (movieActors=="") {
        alert("Movie actors cannot be empty");
        return;
    }
    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors + "</input>";
    document.getElementById("moviesList").appendChild(li);
    document.getElementById("inputTitle").value = "";
    document.getElementById("inputYear").value = "";
    document.getElementById("inputActors").value = "";
    // alert(movieTitle);
    // console.log(movieTitle);
}

function delMovie() {
    var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    // for (var i = checkedBoxes.length - 1; i >= 0; i--){
    //     var li = checkedBoxes[i].parentNode;
    //     li.parentNode.removeChild(li);
    // }

    for (var i = checkedBoxes.length - 1; i >= 0; i--){
        document.getElementById("moviesList").removeChild(checkedBoxes[i].parentNode);
    }
}