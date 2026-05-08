/**
 * @name        Export @2x and @1x
 * @description Exports the document at 100% (@2x) and 50% (@1x).
 * @target      photoshop
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target photoshop

(function () {
    if (app.documents.length === 0) {
        alert("Please open a document.");
        return;
    }

    var doc = app.activeDocument;
    var folder = Folder.selectDialog("Output folder");
    if (!folder) return;

    var baseName = doc.name.replace(/\.[^\.]+$/, "");

    var file2x = new File(folder + "/" + baseName + "@2x.png");
    var opts = new PNGSaveOptions();
    opts.interlaced = false;
    doc.saveAs(file2x, opts, true, Extension.LOWERCASE);

    var dup = doc.duplicate(baseName + "_1x", true);
    dup.resizeImage(
        UnitValue(dup.width.value / 2, "px"),
        UnitValue(dup.height.value / 2, "px"),
        dup.resolution,
        ResampleMethod.BICUBICSHARPER
    );
    var file1x = new File(folder + "/" + baseName + "@1x.png");
    dup.saveAs(file1x, opts, true, Extension.LOWERCASE);
    dup.close(SaveOptions.DONOTSAVECHANGES);

    alert("Done:\n" + file2x.fsName + "\n" + file1x.fsName);
})();
