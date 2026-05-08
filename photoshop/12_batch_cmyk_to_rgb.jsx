/**
 * @name        Batch CMYK to RGB
 * @description Converts every CMYK image in a folder to sRGB and saves to output folder.
 * @target      photoshop
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target photoshop

(function () {
    var srcFolder = Folder.selectDialog("Input folder");
    if (!srcFolder) return;
    var dstFolder = Folder.selectDialog("Output folder");
    if (!dstFolder) return;

    var files = srcFolder.getFiles(/\.(jpg|jpeg|tif|tiff|psd|png)$/i);
    var converted = 0;

    var displayDialogsOriginal = app.displayDialogs;
    app.displayDialogs = DialogModes.NO;

    for (var i = 0; i < files.length; i++) {
        try {
            var doc = app.open(files[i]);
            if (doc.mode === DocumentMode.CMYK) {
                doc.changeMode(ChangeMode.RGB);
            }
            var baseName = files[i].name.replace(/\.[^\.]+$/, "");
            var outFile = new File(dstFolder + "/" + baseName + ".jpg");
            var opts = new JPEGSaveOptions();
            opts.quality = 11;
            opts.embedColorProfile = true;
            doc.saveAs(outFile, opts, true, Extension.LOWERCASE);
            doc.close(SaveOptions.DONOTSAVECHANGES);
            converted++;
        } catch (e) {}
    }

    app.displayDialogs = displayDialogsOriginal;
    alert("Converted " + converted + " files.");
})();
