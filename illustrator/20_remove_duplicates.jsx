/**
 * @name        Remove Duplicate Objects
 * @description Detects and removes objects sharing identical position and size.
 * @target      illustrator
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

#target illustrator

(function () {
    if (app.documents.length === 0) { alert("Please open a document."); return; }
    var doc = app.activeDocument;

    var seen = {};
    var removed = 0;

    function key(o) {
        var p = o.position;
        return Math.round(p[0]) + "_" + Math.round(p[1]) + "_"
             + Math.round(o.width) + "_" + Math.round(o.height) + "_"
             + o.typename;
    }

    function walk(items) {
        var toRemove = [];
        for (var i = 0; i < items.length; i++) {
            var it = items[i];
            try {
                var k = key(it);
                if (seen[k]) {
                    toRemove.push(it);
                } else {
                    seen[k] = true;
                }
            } catch (e) {}
        }
        for (var j = 0; j < toRemove.length; j++) {
            try { toRemove[j].remove(); removed++; } catch (e) {}
        }
    }

    walk(doc.pageItems);
    alert("Removed " + removed + " duplicates.");
})();
