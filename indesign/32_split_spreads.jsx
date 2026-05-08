/**
 * @name        Split Spreads
 * @description Disables "Allow Document Pages to Shuffle" so spreads become single pages.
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
    try {
        doc.documentPreferences.allowPageShuffle = false;
        for (var i = 0; i < doc.spreads.length; i++) {
            doc.spreads[i].allowPageShuffle = false;
        }
        alert("Spreads split.");
    } catch (e) {
        alert("Error: " + e.message);
    }
})();
