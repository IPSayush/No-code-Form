
let adminFormData = {
    headingInputLabel: "",
    firstInputLabel: "",
    secondInputLabel: "",
    thirdInputLabel: "",
    commentInputLabel: "",
    selectInputLabel: "",
    radioInputLabel: "",
    checkboxInputLabel: ""
}
let clearAdminForm = document.getElementById("clear-admin-form");
const adminFrom = document.getElementById("admin-form");
let myForm = document.getElementById("myForm");
let userFormHeading = document.getElementById("user-form-heading");

adminFrom.addEventListener("submit", function (event) {
    event.preventDefault();
    let admin_key = document.getElementById("admin_key").value;

    if (admin_key === "ayush123") {
        adminFormData.headingInputLabel = document.getElementById("admin_heading_input").value;
        adminFormData.firstInputLabel = document.getElementById("admin_first_input").value;
        adminFormData.secondInputLabel = document.getElementById("admin_second_input").value;
        adminFormData.thirdInputLabel = document.getElementById("admin_third_input").value;
        adminFormData.commentInputLabel = document.getElementById("admin_comment_input").value;
        adminFormData.selectInputLabel = document.getElementById("admin_select_input").value;
        adminFormData.radioInputLabel = document.getElementById("admin_radio_input").value;
        adminFormData.checkboxInputLabel = document.getElementById("admin_checkbox_input").value;


        if (adminFormData.firstInputLabel !== "") {
            userFormHeading.innerHTML += `<h2 class="form-heading">${adminFormData.headingInputLabel}</h2>`
        }
        if (adminFormData.firstInputLabel !== "") {
            // adminFormData.firstInputLabel = document.getElementById("admin_first_input").value;
            myForm.innerHTML += `<div class="field half">
                <label>${adminFormData.firstInputLabel}</label>
                <input type="text" id="fullName" placeholder="Enter here">
                </div>`;
        }
        if (adminFormData.secondInputLabel !== "") {
            // adminFormData.secondInputLabel = document.getElementById("admin_second_input").value;
            myForm.innerHTML += `
                    <div class="field half">
                    <label>${adminFormData.secondInputLabel}</label>
                    <input type="email" id="email" placeholder="Enter here">
                    </div>`;
        }
        if (adminFormData.thirdInputLabel !== "") {
            // adminFormData.thirdInputLabel = document.getElementById("admin_third_input").value;
            myForm.innerHTML += `  <div class="field half">
                <label>${adminFormData.thirdInputLabel}</label>
                <input type="tel" id="contact" placeholder="Enter here">
                </div>`;
        }
        if (adminFormData.commentInputLabel !== "") {
            // adminFormData.commentInputLabel = document.getElementById("admin_comment_input").value;
            myForm.innerHTML += `<div class="field">
                <label>${adminFormData.commentInputLabel}</label>
                <textarea id="message" placeholder="Write something..."></textarea>
            </div>`;
        }
        if (adminFormData.selectInputLabel !== "") {
            // adminFormData.selectInputLabel = document.getElementById("admin_select_input").value;
            myForm.innerHTML += `<div class="field half">
                <label>${adminFormData.selectInputLabel}</label>
                <select id="topic">
                    <option value="">Select</option>
                    <option value="support">Option 1</option>
                    <option value="feedback">Option 2</option>
                    <option value="other">Option 3</option>
                </select>
            </div>`;
        }
        if (adminFormData.radioInputLabel !== "") {
            // adminFormData.radioInputLabel = document.getElementById("admin_radio_input").value;
            myForm.innerHTML += `<div class="field">
                <label>${adminFormData.radioInputLabel}</label>
                <div class="radio-group" id="methodGroup">
                    <label class="radio-option">
                        <input type="radio" name="method" value="email"> Radio 1
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="method" value="phone"> Radio 2
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="method" value="whatsapp"> Radio 3
                    </label>
                </div>
            </div>`;
        }
        if (adminFormData.checkboxInputLabel !== "") {
            // adminFormData.checkboxInputLabel = document.getElementById("admin_checkbox_input").value;
            myForm.innerHTML += ` <div class="field">
                <label class="checkbox-container">
                    <input type="checkbox" id="agree">
                    ${adminFormData.checkboxInputLabel}
                </label>
            </div>`;
        }
        myForm.innerHTML += ` <div class="form-actions">
                <button type="submit" class="submit-btn">Submit</button>
            </div>`;
        // <button type="button" class="clear-btn" id="clear">Clear</button>
        // adminFormData.firstInputLabel = document.getElementById("admin_first_input").value;
        // adminFormData.secondInputLabel = document.getElementById("admin_second_input").value;
        // adminFormData.thirdInputLabel = document.getElementById("admin_third_input").value;
        // adminFormData.commentInputLabel = document.getElementById("admin_comment_input").value;
        // adminFormData.selectInputLabel = document.getElementById("admin_select_input").value;
        // adminFormData.radioInputLabel = document.getElementById("admin_radio_input").value;
        // adminFormData.checkboxInputLabel = document.getElementById("admin_checkbox_input").value;

    } else {
        alert('Please Enter The Correct Key')
    }
});

function highlightSelectedRadio() {
    document.querySelectorAll(".radio-option").forEach(opt => opt.classList.remove("selected"));
    let selected = document.querySelector("input[name='method']:checked");
    if (selected) {
        selected.closest(".radio-option").classList.add("selected");
    }
}

document.getElementById("myForm").addEventListener("input", () => {

    highlightSelectedRadio();
});

document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form saved successfully!");
});

document.getElementById("clear").addEventListener("click", function () {
    sessionStorage.removeItem(KEY);
    document.getElementById("myForm").reset();
    highlightSelectedRadio();
});