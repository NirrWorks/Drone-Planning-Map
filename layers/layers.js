var wms_layers = [];


        var lyr_gallimaps_0 = new ol.layer.Tile({
            'title': 'gallimaps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://map-init.gallimap.com/styles/light/{z}/{x}/{y}.png'
            })
        });
var format_JOINED_DATA_1 = new ol.format.GeoJSON();
var features_JOINED_DATA_1 = format_JOINED_DATA_1.readFeatures(json_JOINED_DATA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JOINED_DATA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JOINED_DATA_1.addFeatures(features_JOINED_DATA_1);
var lyr_JOINED_DATA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JOINED_DATA_1, 
                style: style_JOINED_DATA_1,
                popuplayertitle: 'JOINED_DATA',
                interactive: true,
                title: '<img src="styles/legend/JOINED_DATA_1.png" /> JOINED_DATA'
            });

lyr_gallimaps_0.setVisible(true);lyr_JOINED_DATA_1.setVisible(true);
var layersList = [lyr_gallimaps_0,lyr_JOINED_DATA_1];
lyr_JOINED_DATA_1.set('fieldAliases', {'gana_name': 'gana_name', 'Total Population': 'Total Population', 'gana_type': 'gana_type', 'area': 'area', 'district': 'district', 'province': 'province', });
lyr_JOINED_DATA_1.set('fieldImages', {'gana_name': 'TextEdit', 'Total Population': 'TextEdit', 'gana_type': 'TextEdit', 'area': 'TextEdit', 'district': 'TextEdit', 'province': 'TextEdit', });
lyr_JOINED_DATA_1.set('fieldLabels', {'gana_name': 'inline label - always visible', 'Total Population': 'inline label - always visible', 'gana_type': 'inline label - always visible', 'area': 'inline label - always visible', 'district': 'inline label - always visible', 'province': 'inline label - always visible', });
lyr_JOINED_DATA_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});