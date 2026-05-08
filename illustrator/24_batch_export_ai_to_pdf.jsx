/**
 * @name        Batch Export AI Files to PDF
 * @description Opens every .ai file in a folder and saves it as a multi-page PDF
 *              (one page per artboard). Output goes to a separate folder.
 * @target      illustrator
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target illustrator

(function () {
    var srcFolder = Folder.selectDialog("Input folder (.ai files)");
    if (!srcFolder) return;
    var dstFolder = Folder.selectDialog("Output folder");
    if (!dstFolder) return;

    var files = srcFolder.getFiles(/\.ai$/i);
    if (files.length === 0) {
        alert("No .ai files found.");
        return;
    }

    var count = 0;
    for (var i = 0; i < files.length; i++) {
        try {
            var doc = app.open(files[i]);
            var baseName = files[i].name.replace(/\.[^\.]+$/, "");
            var outFile = new File(dstFolder + "/" + baseName + ".pdf");

            var opts = new PDFSaveOptions();
            opts.compatibility = PDFCompatibility.ACROBAT5;
            opts.preserveEditability = false;
            opts.viewAfterSaving = false;
            if (doc.artboards.length > 1) {
                opts.saveMultipleArtboards = true;
                opts.artboardRange = "1-" + doc.artboards.length;
            }
            doc.saveAs(outFile, opts);
            doc.close(SaveOptions.DONOTSAVECHANGES);
            count++;
        } catch (e) {}
    }

    alert("Exported " + count + " PDF files.");
})();
