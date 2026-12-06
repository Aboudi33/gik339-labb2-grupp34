const checkbox = document.getElementById("divStyle");
const textfield = document.getElementsByClassName("textfield");
const button = document.querySelector("#removebutton");
const div = document.getElementsByTagName("div")[0];
function handleInput(event) {
    console.log(event.target);

    if (event.target.id === "content") {div.textContent = event.target.value; 
    }

}    
    checkbox.addEventListener("change", function() {
        const color = textfield[0].value;
        div.style.backgroundColor = color;

        
    });

    textfield[0].addEventListener("input", handleInput);
    textfield[1].addEventListener("input", handleInput);

    button.addEventListener("click", function() {div.remove();
    });


