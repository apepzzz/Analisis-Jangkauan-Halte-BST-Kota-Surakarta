var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_KECAMATANKOTASURAKARTA_1 = new ol.format.GeoJSON();
var features_KECAMATANKOTASURAKARTA_1 = format_KECAMATANKOTASURAKARTA_1.readFeatures(json_KECAMATANKOTASURAKARTA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KECAMATANKOTASURAKARTA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KECAMATANKOTASURAKARTA_1.addFeatures(features_KECAMATANKOTASURAKARTA_1);
var lyr_KECAMATANKOTASURAKARTA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KECAMATANKOTASURAKARTA_1, 
                style: style_KECAMATANKOTASURAKARTA_1,
                popuplayertitle: 'KECAMATAN KOTA SURAKARTA',
                interactive: true,
                title: '<img src="styles/legend/KECAMATANKOTASURAKARTA_1.png" /> KECAMATAN KOTA SURAKARTA'
            });
var format_BUFFER60M_2 = new ol.format.GeoJSON();
var features_BUFFER60M_2 = format_BUFFER60M_2.readFeatures(json_BUFFER60M_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BUFFER60M_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BUFFER60M_2.addFeatures(features_BUFFER60M_2);
var lyr_BUFFER60M_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BUFFER60M_2, 
                style: style_BUFFER60M_2,
                popuplayertitle: 'BUFFER 60 M',
                interactive: true,
                title: '<img src="styles/legend/BUFFER60M_2.png" /> BUFFER 60 M'
            });
var format_JARINGANJALAN_3 = new ol.format.GeoJSON();
var features_JARINGANJALAN_3 = format_JARINGANJALAN_3.readFeatures(json_JARINGANJALAN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JARINGANJALAN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JARINGANJALAN_3.addFeatures(features_JARINGANJALAN_3);
var lyr_JARINGANJALAN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JARINGANJALAN_3, 
                style: style_JARINGANJALAN_3,
                popuplayertitle: 'JARINGAN JALAN',
                interactive: true,
                title: '<img src="styles/legend/JARINGANJALAN_3.png" /> JARINGAN JALAN'
            });
var format_INTERSECTATION_4 = new ol.format.GeoJSON();
var features_INTERSECTATION_4 = format_INTERSECTATION_4.readFeatures(json_INTERSECTATION_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INTERSECTATION_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INTERSECTATION_4.addFeatures(features_INTERSECTATION_4);
var lyr_INTERSECTATION_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INTERSECTATION_4, 
                style: style_INTERSECTATION_4,
                popuplayertitle: 'INTERSECTATION',
                interactive: true,
                title: '<img src="styles/legend/INTERSECTATION_4.png" /> INTERSECTATION'
            });
var format_SERVICEAREA400M_5 = new ol.format.GeoJSON();
var features_SERVICEAREA400M_5 = format_SERVICEAREA400M_5.readFeatures(json_SERVICEAREA400M_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SERVICEAREA400M_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SERVICEAREA400M_5.addFeatures(features_SERVICEAREA400M_5);
var lyr_SERVICEAREA400M_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SERVICEAREA400M_5, 
                style: style_SERVICEAREA400M_5,
                popuplayertitle: 'SERVICE AREA 400 M.',
                interactive: true,
                title: '<img src="styles/legend/SERVICEAREA400M_5.png" /> SERVICE AREA 400 M.'
            });
var format_HALTEBSTSOLO_6 = new ol.format.GeoJSON();
var features_HALTEBSTSOLO_6 = format_HALTEBSTSOLO_6.readFeatures(json_HALTEBSTSOLO_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HALTEBSTSOLO_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HALTEBSTSOLO_6.addFeatures(features_HALTEBSTSOLO_6);
var lyr_HALTEBSTSOLO_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HALTEBSTSOLO_6, 
                style: style_HALTEBSTSOLO_6,
                popuplayertitle: 'HALTE BST SOLO',
                interactive: true,
                title: '<img src="styles/legend/HALTEBSTSOLO_6.png" /> HALTE BST SOLO'
            });

lyr_Positron_0.setVisible(true);lyr_KECAMATANKOTASURAKARTA_1.setVisible(true);lyr_BUFFER60M_2.setVisible(true);lyr_JARINGANJALAN_3.setVisible(true);lyr_INTERSECTATION_4.setVisible(true);lyr_SERVICEAREA400M_5.setVisible(true);lyr_HALTEBSTSOLO_6.setVisible(true);
var layersList = [lyr_Positron_0,lyr_KECAMATANKOTASURAKARTA_1,lyr_BUFFER60M_2,lyr_JARINGANJALAN_3,lyr_INTERSECTATION_4,lyr_SERVICEAREA400M_5,lyr_HALTEBSTSOLO_6];
lyr_KECAMATANKOTASURAKARTA_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'KDCPUM': 'KDCPUM', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Luas_1': 'Luas_1', });
lyr_BUFFER60M_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'type': 'type', 'start': 'start', });
lyr_JARINGANJALAN_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', });
lyr_INTERSECTATION_4.set('fieldAliases', {'Name': 'Name', 'Luas Area': 'Luas Area', 'NAMOBJ': 'NAMOBJ', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'Luas_1': 'Luas_1', });
lyr_SERVICEAREA400M_5.set('fieldAliases', {'Name': 'Name', });
lyr_HALTEBSTSOLO_6.set('fieldAliases', {'Name': 'Name', 'Foto Halte': 'Foto Halte', });
lyr_KECAMATANKOTASURAKARTA_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'KDCPUM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Luas_1': 'TextEdit', });
lyr_BUFFER60M_2.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'type': '', 'start': '', });
lyr_JARINGANJALAN_3.set('fieldImages', {'OBJECTID': 'TextEdit', });
lyr_INTERSECTATION_4.set('fieldImages', {'Name': 'TextEdit', 'Luas Area': 'TextEdit', 'NAMOBJ': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'Luas_1': 'TextEdit', });
lyr_SERVICEAREA400M_5.set('fieldImages', {'Name': 'TextEdit', });
lyr_HALTEBSTSOLO_6.set('fieldImages', {'Name': 'TextEdit', 'Foto Halte': 'ExternalResource', });
lyr_KECAMATANKOTASURAKARTA_1.set('fieldLabels', {'NAMOBJ': 'no label', 'KDCPUM': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Luas_1': 'no label', });
lyr_BUFFER60M_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_JARINGANJALAN_3.set('fieldLabels', {'OBJECTID': 'no label', });
lyr_INTERSECTATION_4.set('fieldLabels', {'Name': 'no label', 'Luas Area': 'no label', 'NAMOBJ': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'Luas_1': 'no label', });
lyr_SERVICEAREA400M_5.set('fieldLabels', {'Name': 'header label - visible with data', });
lyr_HALTEBSTSOLO_6.set('fieldLabels', {'Name': 'inline label - always visible', 'Foto Halte': 'inline label - always visible', });
lyr_HALTEBSTSOLO_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});