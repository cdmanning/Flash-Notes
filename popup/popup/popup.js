/* Global textArea Object */
const textArea = document.getElementById('notes');



/* Button Functions Section */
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

window.onload = function () {
    textArea.value = fetchContentFromStorage();
    saveMemento(textArea.value);
};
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



    TODO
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
          const tempInput = document.createElement('input');
          tempInput.value = selectedText;
          tempInput.style.position = 'absolute'; 
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
      }

    /* Edit Menu */
    var UndoButton = document.getElementById("undo-btn");
    UndoButton.addEventListener('click', function () {
        undo()
    })
    var RedoButton = document.getElementById("redo-btn");
    RedoButton.addEventListener('click', function () {
        redo()
    })
    var CutButton  = document.getElementById("cut-btn");
    CutButton.addEventListener('click', function () {
    
    })
    var CopyButton = document.getElementById("copy-btn");
    CopyButton.addEventListener('click', function () {
        copySelectedText();
    })




    var PasteButton = document.getElementById("paste-btn");
    var DeleteButton = document.getElementById("delete-btn");
    var SelectAllButton  = document.getElementById("selectall-btn");



    /* View menu */
    var ZoomInButton  = document.getElementById("zoomin-btn");

    var ZoomOutButton  = document.getElementById("zoomout-btn");
    
    var ViewModeButton  = document.getElementById("viewmode-btn");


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
//  Save memento on each keydown
textArea.addEventListener('keydown', () => {
    saveMemento(textArea.value);
})

// Allows for tab to indent functionality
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

