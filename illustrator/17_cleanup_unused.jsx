/**
 * @name        Cleanup Unused Swatches/Brushes/Symbols
 * @description Tries to remove unused swatches, brushes, and symbols.
 *              In-use items normally throw an error on remove and are skipped,
 *              but behavior varies by Illustrator version. SAVE YOUR FILE FIRST.
 * @target      illustrator
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.1
 */

#target illustrator

(function () {
    if (app.documents.length === 0) {
        alert("Please open a document.");
        return;
    }

    var go = confirm(
        "This will attempt to remove unused swatches, brushes, and symbols.\n\n" +
        "Behavior varies between Illustrator versions: in some versions, in-use " +
        "items may also be removed. Please SAVE YOUR FILE before continuing.\n\n" +
        "Proceed?"
    );
    if (!go) return;

    try {
        var doc = app.activeDocument;
        var swDeleted = 0;
        for (var i = doc.swatches.length - 1; i >= 0; i--) {
            try {
                if (doc.swatches[i].name === "[Registration]" || doc.swatches[i].name === "[None]") continue;
                doc.swatches[i].remove();
                swDeleted++;
            } catch (e) {}
        }
        var brDeleted = 0;
        for (var j = doc.brushes.length - 1; j >= 0; j--) {
            try { doc.brushes[j].remove(); brDeleted++; } catch (e) {}
        }
        var syDeleted = 0;
        for (var k = doc.symbols.length - 1; k >= 0; k--) {
            try { doc.symbols[k].remove(); syDeleted++; } catch (e) {}
        }

        alert("Removed:\n  Swatches: " + swDeleted + "\n  Brushes: " + brDeleted + "\n  Symbols: " + syDeleted);
    } catch (e) {
        alert("Error: " + e.message);
    }
})();
