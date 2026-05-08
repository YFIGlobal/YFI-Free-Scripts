/**
 * @name        List Broken Links
 * @description Lists all missing or modified links in the document.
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
    var report = [];

    for (var i = 0; i < doc.links.length; i++) {
        var link = doc.links[i];
        var status = String(link.status);
        if (status.indexOf("MISSING") !== -1 || status.indexOf("MODIFIED") !== -1
            || status === "LinkStatus.LINK_MISSING" || status === "LinkStatus.LINK_OUT_OF_DATE") {
            report.push((report.length + 1) + ". [" + link.status + "] " + link.name);
        }
    }

    if (report.length === 0) {
        alert("All links OK.");
    } else {
        alert("Problem links:\n\n" + report.join("\n"));
    }
})();
