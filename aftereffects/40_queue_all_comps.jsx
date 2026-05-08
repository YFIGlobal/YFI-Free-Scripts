/**
 * @name        Queue All Comps
 * @description Adds every CompItem in the project to the render queue.
 * @target      aftereffects
 * @author      YFI-Global
 * @license     MIT
 * @version     1.0.0
 */

(function () {
    if (app.project.numItems === 0) {
        alert("Project is empty.");
        return;
    }

    app.beginUndoGroup("Queue All Comps");
    var added = 0;
    for (var i = 1; i <= app.project.numItems; i++) {
        var item = app.project.item(i);
        if (item instanceof CompItem) {
            app.project.renderQueue.items.add(item);
            added++;
        }
    }
    app.endUndoGroup();

    alert("Added " + added + " comps to render queue.");
})();
