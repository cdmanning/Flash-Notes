// Light = false, Dark = true

//onClick buttons
var SaveButton = document.getElementById('save-btn');
var ResetButton = document.getElementById('restore-btn');
var CloseButton = document.getElementById('close-btn');

//userInput fields
var FontSizeInput = document.getElementById('font-size-input');
var FontFamilyInput = document.getElementById('font-family-select');
var FontWeightInput = document.getElementById('font-weight-select');
var themeToggleInput = document.getElementById('darkmode-toggle')

//settings object
var settings









//stores settings in localStorage
const saveSettings = () => {

    //retreives values from user input fields
    settings = {
        fontSize: FontSizeInput.value,
        fontFamily: FontFamilyInput.value,
        fontWeight: FontWeightInput.value,
        theme: themeToggleInput.checked
    }
    //stores settings object in localStorage
    localStorage.setItem('settings', JSON.stringify(settings))

};




//resets the values of the input fields & does not save the settings to localStorage
const resetSettings = () => {
    FontSizeInput.value = 14
    FontFamilyInput.value = 'Arial'
    FontWeightInput.value = 'Normal'
    themeToggleInput.checked  = true
};




/* onClick Listener Section */
function addClickEvents() {
    SaveButton.addEventListener('click', function () {
        saveSettings();
        window.location.href = '../popup/popup.html';
    })
    ResetButton.addEventListener('click', function () {
        resetSettings();
    })
    CloseButton.addEventListener('click', function () {
        window.location.href = '../popup/popup.html';
    })
    themeToggleInput.addEventListener('click', function () {
        //Change page theme to match the state
    })
}



//Syncs the values of the input fields with the localStorage
function representSettings() {
    FontSizeInput.value = settings.fontSize
    FontFamilyInput.value = settings.fontFamily
    FontWeightInput.value = settings.fontWeight
    themeToggleInput.checked = settings.theme
}


//onLoad function calls
window.onload = function  () {
    settings = JSON.parse(localStorage.getItem('settings'))
    representSettings()
    addClickEvents()
};


