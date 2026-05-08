/**
 * @name        Distribute in Circle
 * @description Arranges selected objects evenly around a circle.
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
    var sel = doc.selection;
    if (!sel || sel.length < 2) {
        alert("Select 2 or more objects.");
        return;
    }

    var rInput = prompt("Circle radius (px):", "200");
    if (rInput === null) return;
    var radius = parseFloat(rInput);
    if (isNaN(radius) || radius <= 0) return;

    // Find selection center
    var sumX = 0, sumY = 0;
    for (var i = 0; i < sel.length; i++) {
        sumX += sel[i].position[0] + sel[i].width / 2;
        sumY += sel[i].position[1] - sel[i].height / 2;
    }
    var cx = sumX / sel.length;
    var cy = sumY / sel.length;

    var angleStep = (Math.PI * 2) / sel.length;
    for (var j = 0; j < sel.length; j++) {
        var angle = -Math.PI / 2 + j * angleStep;
        var x = cx + radius * Math.cos(angle) - sel[j].width / 2;
        var y = cy - radius * Math.sin(angle) + sel[j].height / 2;
        sel[j].position = [x, y];
    }

    alert("Distributed " + sel.length + " objects in a circle.");
})();
