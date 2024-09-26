/* Global textArea Object */
const textArea = document.getElementById('notes');



/* Button Functions Callable Section */
function print(content) {
    w = window.open();
    w.document.write(content);
    w.print();
    w.close();
}
function download(data, filename, type) {
    var file = new Blob([data], { type: type });
    if (window.navigator.msSaveOrOpenBlob)
        window.navigator.msSaveOrOpenBlob(file, filename);
    else {
        var a = document.createElement("a"),
            url = URL.createObjectURL(file);
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () {
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }, 0);
    }
}
function getClipboard() {
    var placeholder = document.createElement('textarea');
    placeholder.style.position = "absolute"
    document.body.appendChild(placeholder);
    placeholder.focus();
    document.execCommand('paste');
    var value = placeholder.value;
    document.body.removeChild(placeholder)
    return value;
}
function deleteSelectedText() {
    const selectedText = window.getSelection().toString();
    let start = textArea.selectionStart;
    let end = textArea.selectionEnd;
    let text = textArea.value;
    if (selectedText) {
        // Remove the selected text
        textArea.value = text.substring(0, start) + text.substring(end);
        // Reset the cursor to the end of the textarea
        textArea.setSelectionRange(start, start);
    }
}
function cutSelectedText() {
    const selectedText = window.getSelection().toString();
    let start = textArea.selectionStart;
    let end = textArea.selectionEnd;
    let text = textArea.value;
    if (selectedText) {
        copySelectedText()
        // Remove the selected text
        textArea.value = text.substring(0, start) + text.substring(end);
        // Reset the cursor to the end of the textarea
        textArea.setSelectionRange(start, start);
    }
}
function copySelectedText() {
    const selectedText = window.getSelection().toString();
    if (selectedText) {
        // Use textarea instead of input to preserve the linebreaks
        const tempInput = document.createElement('textarea');
        tempInput.value = selectedText;
        tempInput.style.position = 'absolute';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
    }
}




function updateCSStoMatchSettings() {
    settings = JSON.parse(localStorage.getItem('settings'))
    textArea.style.fontSize = settings.fontSize
    textArea.style.fontFamily = settings.fontFamily
    textArea.style.fontWeight = settings.fontWeight
    const root = document.documentElement;
    //By default the extension is in darktheme set by css.
    if (settings.theme === false) {
        //Set light theme
        root.style.setProperty('--color', '#fdf8c8');
        root.style.setProperty('--text', 'Black');
        root.style.setProperty('--left-guide-color', '#d0a090');
        root.style.setProperty('--line-color', '#ccd');
    }
}

window.onload = function () {
    textArea.value = fetchContentFromStorage();
    saveMemento(textArea.value);

    if (localStorage.getItem('settings') === null) {
        settings = {
            fontSize: 14,
            fontFamily: 'Arial',
            fontWeight: 'Normal',
            theme: true
        }
        localStorage.setItem('settings', JSON.stringify(settings))
    }
    updateCSStoMatchSettings()
};





/* Text Area Section */
function fetchContentFromStorage() {
    try {
        var JSONIFIEDtext = localStorage.getItem('content');
        var text = JSON.parse(JSONIFIEDtext);
        return text
    }
    catch (e) {
        return ""
    }
}
function saveContentToStorage() {
    var text = textArea.value;
    var JSONIFIEDtext = JSON.stringify(text);
    localStorage.setItem('content', JSONIFIEDtext);
}
textArea.addEventListener('input', () => {
    // Called whenever an edit is done to the page.
    saveContentToStorage();
})




/* onClick Listener Section */
document.addEventListener('DOMContentLoaded', function () {

    /* File Menu */
    var ClearButton = document.getElementById('refresh-btn');
    ClearButton.addEventListener('click', function () {
        textArea.value = ""
    })
    var OpenButton = document.getElementById('open-btn');
    OpenButton.addEventListener('click', function () {
        const input = document.querySelector("#input");
        input.addEventListener("change", () => {
            const file = input.files.item(0);
            var reader = new FileReader();
            reader.readAsText(file, 'UTF-8');
            reader.onload = readerEvent => {
                var content = readerEvent.target.result;
                console.log(content)
                textArea.value = content
                saveContentToStorage();
            }
        });
        document.getElementById('input').click()
    })
    var SaveButton = document.getElementById('save-btn');
    SaveButton.addEventListener('click', function () {
        if (textArea.value !== "") {
            var copyText = document.getElementById("notes");
            copyText.select();
            download(copyText.value, "New File", ".txt")
        }
    })
    var PrintButton = document.getElementById('print-btn');
    PrintButton.addEventListener('click', function () {
        if (textArea.value !== "") {
            var copyText = document.getElementById("notes");
            copyText.select();
            print(copyText.value)
        }
    })





    /* Edit Menu */
    var UndoButton = document.getElementById("undo-btn");
    UndoButton.addEventListener('click', function () {
        undo()
    })
    var RedoButton = document.getElementById("redo-btn");
    RedoButton.addEventListener('click', function () {
        redo()
    })
    var CutButton = document.getElementById("cut-btn");
    CutButton.addEventListener('click', function () {
        cutSelectedText()
    })
    var CopyButton = document.getElementById("copy-btn");
    CopyButton.addEventListener('click', function () {
        copySelectedText()
    })


    var PasteButton = document.getElementById("paste-btn");
    PasteButton.addEventListener('click', function () {
        let start = textArea.selectionStart
        let end = textArea.selectionEnd
        let textCurrent = textArea.value;
        let textBefore = textCurrent.substring(-1, start);
        let textAfter = textCurrent.substring(end, textArea.length);
        let clipboardContents = getClipboard()
        textArea.value = textBefore + clipboardContents + textAfter;
        saveContentToStorage();
    })





    var DeleteButton = document.getElementById("delete-btn");
    DeleteButton.addEventListener('click', function () {
        deleteSelectedText()
    })
    var SelectAllButton = document.getElementById("selectall-btn");
    SelectAllButton.addEventListener('click', function () {
        textArea.select();
    })


    /* View menu */
    var ZoomInButton = document.getElementById("zoomin-btn");
    ZoomInButton.addEventListener('click', function () {

        var style = window.getComputedStyle(textArea, null).getPropertyValue('font-size');
        var fontSize = parseFloat(style);
        if (fontSize < 32) {
            textArea.style.fontSize = (fontSize + 2) + 'px';
        }
    })


    var ZoomOutButton = document.getElementById("zoomout-btn");
    ZoomOutButton.addEventListener('click', function () {

        var style = window.getComputedStyle(textArea, null).getPropertyValue('font-size');
        var fontSize = parseFloat(style);
        if (fontSize > 10) {
            textArea.style.fontSize = (fontSize - 2) + 'px';
        }
    })


    var ViewModeButton = document.getElementById("viewmode-btn");
    ViewModeButton.addEventListener('click', function () {
        if (textArea.readOnly) {
            textArea.readOnly = false
        } else {
            textArea.readOnly = true
        }
    })



    var settingsButton = document.getElementById("settings-btn")
    settingsButton.addEventListener('click', function () {
        window.location.href = "../settings/settings.html";
    })


})






/* Memento Section */
const mementos = []
const redo_mementos = []
function saveMemento(value) {
    mementos.push(value)
}
function saveRedoMemento(value) {
    redo_mementos.push(value)
}
function undo() {
    saveRedoMemento(textArea.value)
    const lastMemento = mementos.pop()
    if (lastMemento != undefined) {
        textArea.value = lastMemento
        saveContentToStorage()
    }
}
function redo() {
    saveMemento(textArea.value)
    const lastRedoMemento = redo_mementos.pop()
    if (lastRedoMemento != undefined) {
        textArea.value = lastRedoMemento
        saveContentToStorage()
    }
}


/* Text Area Listeners */
// Save memento on each keydown
textArea.addEventListener('keydown', () => {
    saveMemento(textArea.value);
})

// Implements tab to indent functionality
textArea.addEventListener('keydown', function (e) {
    if (e.key == 'Tab') {
        e.preventDefault();
        var start = this.selectionStart;
        var end = this.selectionEnd;
        this.value = this.value.substring(0, start) +
            "\t" + this.value.substring(end);
        this.selectionStart =
            this.selectionEnd = start + 1;
    }
});

