/**
 * @name        Convert RGB Colors to CMYK (per object)
 * @description Walks all path items and converts RGB fills/strokes to CMYK.
 *              Document color mode is NOT changed; individual color objects are.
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

    var go = confirm(
        "This will convert every RGB fill and stroke color in the document to CMYK.\n\n" +
        "Colors will shift slightly (RGB and CMYK gamuts differ). SAVE YOUR FILE first.\n\n" +
        "Proceed?"
    );
    if (!go) return;

    var doc = app.activeDocument;

    function rgbToCmyk(r, g, b) {
        // Naive RGB->CMYK conversion (no profile management)
        var rN = r / 255, gN = g / 255, bN = b / 255;
        var k = 1 - Math.max(rN, gN, bN);
        if (k >= 1) {
            var black = new CMYKColor();
            black.cyan = 0; black.magenta = 0; black.yellow = 0; black.black = 100;
            return black;
        }
        var c = (1 - rN - k) / (1 - k);
        var m = (1 - gN - k) / (1 - k);
        var y = (1 - bN - k) / (1 - k);
        var col = new CMYKColor();
        col.cyan = c * 100;
        col.magenta = m * 100;
        col.yellow = y * 100;
        col.black = k * 100;
        return col;
    }

    function convertColor(color) {
        if (color && color.typename === "RGBColor") {
            return rgbToCmyk(color.red, color.green, color.blue);
        }
        return null;
    }

    var converted = 0;
    for (var i = 0; i < doc.pathItems.length; i++) {
        var item = doc.pathItems[i];
        try {
            if (item.filled) {
                var newFill = convertColor(item.fillColor);
                if (newFill) { item.fillColor = newFill; converted++; }
            }
            if (item.stroked) {
                var newStroke = convertColor(item.strokeColor);
                if (newStroke) { item.strokeColor = newStroke; converted++; }
            }
        } catch (e) {}
    }

    alert("Converted " + converted + " color values to CMYK.");
})();
