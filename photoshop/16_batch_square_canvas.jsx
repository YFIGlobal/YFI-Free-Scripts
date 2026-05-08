/**
 * @name        Batch Make Square Canvas
 * @description Expands each image's canvas to a square based on the longer edge.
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

    var files = srcFolder.getFiles(/\.(jpg|jpeg|png|tif|tiff|psd|webp|bmp)$/i);
    if (files.length === 0) {
        alert("No images found.");
        return;
    }

    var oldUnits = preferences.rulerUnits;
    var displayDialogsOriginal = app.displayDialogs;
    preferences.rulerUnits = Units.PIXELS;
    app.displayDialogs = DialogModes.NO;

    var count = 0;
    for (var i = 0; i < files.length; i++) {
        try {
            var doc = app.open(files[i]);
            var w = doc.width.as("px");
            var h = doc.height.as("px");
            var size = Math.max(w, h);
            doc.resizeCanvas(UnitValue(size, "px"), UnitValue(size, "px"), AnchorPosition.MIDDLECENTER);

            var ext = files[i].name.match(/\.[^\.]+$/);
            ext = ext ? ext[0].toLowerCase() : ".jpg";
            var baseName = files[i].name.replace(/\.[^\.]+$/, "");
            var outFile = new File(dstFolder + "/" + baseName + ext);

            if (ext === ".png") {
                doc.saveAs(outFile, new PNGSaveOptions(), true, Extension.LOWERCASE);
            } else if (ext === ".psd") {
                var psdOpts = new PhotoshopSaveOptions();
                psdOpts.maximizeCompatibility = true;
                doc.saveAs(outFile, psdOpts, true, Extension.LOWERCASE);
            } else {
                var jpgOpts = new JPEGSaveOptions();
                jpgOpts.quality = 10;
                doc.saveAs(outFile, jpgOpts, true, Extension.LOWERCASE);
            }
            doc.close(SaveOptions.DONOTSAVECHANGES);
            count++;
        } catch (e) {}
    }

    preferences.rulerUnits = oldUnits;
    app.displayDialogs = displayDialogsOriginal;
    alert("Squared canvas on " + count + " files.");
})();
