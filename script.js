function saveLetter() {

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;
    let date = document.getElementById("date").value;

    if (name == "" || message == "" || date == "") {
        alert("Please fill all fields!");
    }
    else {

        let letter = {
            name: name,
            message: message,
            date: date
        };

        let letters = JSON.parse(localStorage.getItem("letters")) || [];

        letters.push(letter);

        localStorage.setItem("letters", JSON.stringify(letters));

        alert("Your letter has been saved!");

        document.querySelector("form").reset();
    }
}



function showCapsules() {


    let letters = JSON.parse(localStorage.getItem("letters")) || [];

    let output = document.getElementById("capsules");

    if (letters.length == 0) {
        output.innerHTML = "<p>No capsules saved yet.</p>";
    }
    else {

        output.innerHTML = "";

        for (let i = 0; i < letters.length; i++) {

            output.innerHTML += `
                <div class="card">
                    <h2>${letters[i].name}</h2>
                    <p>${letters[i].message}</p>
                    <p>Opening Date: ${letters[i].date}</p>
                </div>
            `;

        }
    }
}

if (document.getElementById("capsules")) {
    showCapsules();
}



function readLetter(index) {

    let letters = JSON.parse(localStorage.getItem("letters")) || [];

    alert(letters[index].message);

}



function saveMemory() {

    let title = document.getElementById("memoryTitle").value;
    let message = document.getElementById("memoryText").value;

    if (title == "" || message == "") {

        alert("Please fill all fields!");

    }
    else {

        let memory = {
            title: title,
            message: message
        };

        let memories = JSON.parse(localStorage.getItem("memories")) || [];

        memories.push(memory);

        localStorage.setItem("memories", JSON.stringify(memories));

        alert("Your memory has been saved!");

        document.querySelector("form").reset();

        showMemories();
    }
}


function showMemories() {

    let memories = JSON.parse(localStorage.getItem("memories")) || [];

    let output = document.getElementById("memories");

    if (memories.length == 0) {

        output.innerHTML = "<p>No memories saved yet.</p>";

    }
    else {

        output.innerHTML = "";

        for (let i = 0; i < memories.length; i++) {

            output.innerHTML += `
                <div class="card">
                    <h2>${memories[i].title}</h2>
                    <p>${memories[i].message}</p>
                </div>
            `;

        }
    }
}


if (document.getElementById("memories")) {

    showMemories();

}
