/**
 * @name        Auto Backup
 * @description Saves a timestamped copy of the active document to a backups subfolder.
 *              For periodic backups, combine with an OS scheduler.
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
    var folder;
    try {
        folder = new Folder(doc.path + "/backups");
    } catch (e) {
        folder = new Folder(Folder.myDocuments + "/backups");
    }
    if (!folder.exists) folder.create();

    var d = new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    var stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate())
              + "-" + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());

    var baseName = doc.name.replace(/\.[^\.]+$/, "");
    var file = new File(folder + "/" + baseName + "_" + stamp + ".psd");

    var opts = new PhotoshopSaveOptions();
    opts.embedColorProfile = true;
    opts.maximizeCompatibility = true;
    doc.saveAs(file, opts, true, Extension.LOWERCASE);

    alert("Backup saved:\n" + file.fsName);
})();
