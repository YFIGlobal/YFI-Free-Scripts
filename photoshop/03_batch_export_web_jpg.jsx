/**
 * @name        Batch Export Web JPG
 * @description Converts every image in a source folder to a web-optimized JPG.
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

    var input = prompt("JPG quality (1-100):", "80");
    if (input === null) return;
    var quality = parseInt(input, 10);
    if (isNaN(quality) || quality < 1 || quality > 100) quality = 80;

    var files = srcFolder.getFiles(/\.(jpg|jpeg|png|tif|tiff|psd|webp|bmp)$/i);
    if (files.length === 0) {
        alert("No images found in input folder.");
        return;
    }

    var displayDialogsOriginal = app.displayDialogs;
    app.displayDialogs = DialogModes.NO;

    var count = 0;
    for (var i = 0; i < files.length; i++) {
        try {
            var doc = app.open(files[i]);
            var baseName = files[i].name.replace(/\.[^\.]+$/, "");
            var outFile = new File(dstFolder + "/" + baseName + ".jpg");

            var opts = new ExportOptionsSaveForWeb();
            opts.format = SaveDocumentType.JPEG;
            opts.quality = quality;
            opts.includeProfile = false;
            opts.optimized = true;
            doc.exportDocument(outFile, ExportType.SAVEFORWEB, opts);

            doc.close(SaveOptions.DONOTSAVECHANGES);
            count++;
        } catch (e) {}
    }

    app.displayDialogs = displayDialogsOriginal;
    alert("Exported " + count + " JPG files.");
})();
