/**
 * @name        Batch Trim Transparent Edges
 * @description Trims transparent edges from every image in a folder.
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

    var files = srcFolder.getFiles(/\.(png|tif|tiff|psd)$/i);
    if (files.length === 0) {
        alert("No PNG/TIFF/PSD files found (transparent formats).");
        return;
    }

    var displayDialogsOriginal = app.displayDialogs;
    app.displayDialogs = DialogModes.NO;

    var count = 0;
    for (var i = 0; i < files.length; i++) {
        try {
            var doc = app.open(files[i]);
            try {
                doc.trim(TrimType.TRANSPARENT, true, true, true, true);
            } catch (e) {}

            var baseName = files[i].name.replace(/\.[^\.]+$/, "");
            var outFile = new File(dstFolder + "/" + baseName + ".png");
            var opts = new PNGSaveOptions();
            opts.interlaced = false;
            doc.saveAs(outFile, opts, true, Extension.LOWERCASE);
            doc.close(SaveOptions.DONOTSAVECHANGES);
            count++;
        } catch (e) {}
    }

    app.displayDialogs = displayDialogsOriginal;
    alert("Trimmed " + count + " files.");
})();
