/**
 * @name        Save All Open Documents
 * @description Saves every open document with their existing file path.
 * @target      photoshop
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target photoshop

(function () {
    if (app.documents.length === 0) {
        alert("No open documents.");
        return;
    }

    var saved = 0;
    var skipped = 0;

    for (var i = 0; i < app.documents.length; i++) {
        var doc = app.documents[i];
        try {
            doc.path;
            doc.save();
            saved++;
        } catch (e) {
            skipped++;
        }
    }

    alert("Saved: " + saved + "\nSkipped (never saved): " + skipped);
})();
