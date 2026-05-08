/**
 * @name        Random Time Offset
 * @description Offsets each selected layer's start time by a random amount.
 * @target      aftereffects
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

(function () {
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Select a composition.");
        return;
    }

    var sel = comp.selectedLayers;
    if (sel.length === 0) {
        alert("Select at least one layer.");
        return;
    }

    var input = prompt("Max offset (seconds):", "1.0");
    if (input === null) return;
    var maxOffset = parseFloat(input);
    if (isNaN(maxOffset) || maxOffset <= 0) return;

    app.beginUndoGroup("Random Time Offset");
    for (var i = 0; i < sel.length; i++) {
        sel[i].startTime += Math.random() * maxOffset;
    }
    app.endUndoGroup();

    alert("Offset " + sel.length + " layers.");
})();
