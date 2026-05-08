/**
 * @name        Delete Empty Text Frames
 * @description Removes all text frames that contain no characters.
 * @target      indesign
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target indesign

(function () {
    if (app.documents.length === 0) {
        alert("Please open a document.");
        return;
    }

    var doc = app.activeDocument;
    var deleted = 0;
    var frames = doc.textFrames.everyItem().getElements();

    for (var i = frames.length - 1; i >= 0; i--) {
        try {
            var content = frames[i].contents;
            if (!content || /^\s*$/.test(content)) {
                frames[i].remove();
                deleted++;
            }
        } catch (e) {}
    }

    alert("Deleted " + deleted + " empty frames.");
})();
