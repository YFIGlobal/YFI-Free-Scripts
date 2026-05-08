/**
 * @name        Set Bleed and Marks
 * @description Sets 3mm bleed and enables crop marks for PDF export preferences.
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
    var bleed = 3;

    var oldUnits = doc.viewPreferences.horizontalMeasurementUnits;
    doc.viewPreferences.horizontalMeasurementUnits = MeasurementUnits.MILLIMETERS;
    doc.viewPreferences.verticalMeasurementUnits = MeasurementUnits.MILLIMETERS;

    doc.documentPreferences.documentBleedTopOffset = bleed;
    doc.documentPreferences.documentBleedBottomOffset = bleed;
    doc.documentPreferences.documentBleedInsideOrLeftOffset = bleed;
    doc.documentPreferences.documentBleedOutsideOrRightOffset = bleed;

    app.pdfExportPreferences.cropMarks = true;
    app.pdfExportPreferences.bleedMarks = false;
    app.pdfExportPreferences.useDocumentBleedWithPDF = true;

    doc.viewPreferences.horizontalMeasurementUnits = oldUnits;

    alert("Bleed " + bleed + "mm + crop marks enabled.");
})();
