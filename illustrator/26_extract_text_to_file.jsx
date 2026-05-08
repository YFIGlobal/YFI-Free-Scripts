/**
 * @name        Extract All Text to File
 * @description Saves all text content from the document to a .txt file
 *              (one text frame per line, separated by blank lines).
 * @target      illustrator
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target illustrator

(function () {
    if (app.documents.length === 0) {
        alert("Please open a document.");
        return;
    }

    var doc = app.activeDocument;
    if (doc.textFrames.length === 0) {
        alert("No text frames found.");
        return;
    }

    var folder = Folder.selectDialog("Output folder");
    if (!folder) return;

    var baseName = doc.name.replace(/\.[^\.]+$/, "");
    var file = new File(folder + "/" + baseName + "_text.txt");

    file.encoding = "UTF-8";
    file.open("w");
    file.lineFeed = "Unix";

    var count = 0;
    for (var i = 0; i < doc.textFrames.length; i++) {
        try {
            var content = doc.textFrames[i].contents;
            if (content) {
                file.writeln("--- Text frame " + (i + 1) + " ---");
                file.writeln(content);
                file.writeln("");
                count++;
            }
        } catch (e) {}
    }

    file.close();
    alert("Extracted " + count + " text frames to:\n" + file.fsName);
})();
