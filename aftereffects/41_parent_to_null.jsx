/**
 * @name        Parent Selected to a New Null
 * @description Creates a new Null layer and parents all selected layers to it.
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
        alert("Select layers to parent.");
        return;
    }

    app.beginUndoGroup("Parent to Null");
    var nullLayer = comp.layers.addNull();
    nullLayer.name = "CTRL_NULL";
    nullLayer.label = 9;

    for (var i = 0; i < sel.length; i++) {
        sel[i].parent = nullLayer;
    }
    app.endUndoGroup();

    alert("Parented " + sel.length + " layers to " + nullLayer.name + ".");
})();
