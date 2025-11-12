



// // Key name for sessionStorage
    // const KEY = "myFormData";

    // // Load saved data if available
    // function loadData(){
    //   let saved = sessionStorage.getItem(KEY);
    //   if(!saved) return;

    //   let data = JSON.parse(saved);

    //   fullName.value = data.fullName || "";
    //   email.value = data.email || "";
    //   contact.value = data.contact || "";
    //   topic.value = data.topic || "";
    //   message.value = data.message || "";
    //   agree.checked = data.agree || false;

    //   // Restore selected radio
    //   document.querySelectorAll("input[name='method']").forEach(btn => {
    //     btn.checked = (btn.value === data.method);
    //   });

    //   highlightSelectedRadio();
    // }

    // // Save current form values
    // function saveData(){
    //   let data = {
    //     fullName: fullName.value,
    //     email: email.value,
    //     contact: contact.value,
    //     topic: topic.value,
    //     message: message.value,
    //     method: document.querySelector("input[name='method']:checked")?.value,
    //     agree: agree.checked
    //   };

    //   sessionStorage.setItem(KEY, JSON.stringify(data));
    // }

    // // Highlight selected radio visually
    // function highlightSelectedRadio(){
    //   document.querySelectorAll(".radio-option").forEach(opt => opt.classList.remove("selected"));
    //   let selected = document.querySelector("input[name='method']:checked");
    //   if(selected){
    //     selected.closest(".radio-option").classList.add("selected");
    //   }
    // }

    // // Attach event listeners
    // document.getElementById("myForm").addEventListener("input", () => {
    //   saveData();
    //   highlightSelectedRadio();
    // });

    // document.getElementById("myForm").addEventListener("submit", function(e){
    //   e.preventDefault();
    //   alert("Form saved successfully!");
    // });

    // document.getElementById("clear").addEventListener("click", function(){
    //   sessionStorage.removeItem(KEY);
    //   document.getElementById("myForm").reset();
    //   highlightSelectedRadio();
    // });

    // loadData();
