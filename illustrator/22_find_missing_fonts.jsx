/**
 * @name        Find Missing Fonts
 * @description Lists fonts used in the document that are not installed.
 * @target      illustrator
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target illustrator

(function () {
    if (app.documents.length === 0) {
        alert("Please open a document.");
        return;
    }

    var doc = app.activeDocument;
    var usedFonts = {};
    var missing = {};

    for (var i = 0; i < doc.textFrames.length; i++) {
        var tf = doc.textFrames[i];
        try {
            var ranges = tf.textRanges;
            for (var r = 0; r < ranges.length; r++) {
                var attrs = ranges[r].characterAttributes;
                var fontName = attrs.textFont.name;
                if (!usedFonts[fontName]) usedFonts[fontName] = 0;
                usedFonts[fontName]++;
            }
        } catch (e) {}
    }

    var installed = {};
    for (var f = 0; f < app.textFonts.length; f++) {
        installed[app.textFonts[f].name] = true;
    }

    for (var name in usedFonts) {
        if (!installed[name]) missing[name] = usedFonts[name];
    }

    var missingList = [];
    for (var n in missing) missingList.push(n + " (" + missing[n] + " uses)");

    if (missingList.length === 0) {
        alert("All fonts in this document are installed.");
    } else {
        alert("Missing fonts (" + missingList.length + "):\n\n" + missingList.join("\n"));
    }
})();
