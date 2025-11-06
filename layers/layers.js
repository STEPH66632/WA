var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_wallmart_1 = new ol.format.GeoJSON();
var features_wallmart_1 = format_wallmart_1.readFeatures(json_wallmart_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_wallmart_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_wallmart_1.addFeatures(features_wallmart_1);
var lyr_wallmart_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_wallmart_1, 
                style: style_wallmart_1,
                popuplayertitle: 'wallmart',
                interactive: true,
                title: '<img src="styles/legend/wallmart_1.png" /> wallmart'
            });
var format_walmart_2018_11_06_2 = new ol.format.GeoJSON();
var features_walmart_2018_11_06_2 = format_walmart_2018_11_06_2.readFeatures(json_walmart_2018_11_06_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_walmart_2018_11_06_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_walmart_2018_11_06_2.addFeatures(features_walmart_2018_11_06_2);
var lyr_walmart_2018_11_06_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_walmart_2018_11_06_2, 
                style: style_walmart_2018_11_06_2,
                popuplayertitle: 'walmart_2018_11_06',
                interactive: true,
                title: '<img src="styles/legend/walmart_2018_11_06_2.png" /> walmart_2018_11_06'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_wallmart_1.setVisible(true);lyr_walmart_2018_11_06_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_wallmart_1,lyr_walmart_2018_11_06_2];
lyr_wallmart_1.set('fieldAliases', {'index': 'index', 'name': 'name', 'url': 'url', 'street_address': 'street_address', 'city': 'city', 'state': 'state', 'zip_code': 'zip_code', 'country': 'country', 'phone_number_1': 'phone_number_1', 'phone_number_2': 'phone_number_2', 'fax_1': 'fax_1', 'fax_2': 'fax_2', 'email_1': 'email_1', 'email_2': 'email_2', 'website': 'website', 'open_hours': 'open_hours', 'latitude': 'latitude', 'longitude': 'longitude', 'facebook': 'facebook', 'twitter': 'twitter', 'instagram': 'instagram', 'pinterest': 'pinterest', 'youtube': 'youtube', });
lyr_walmart_2018_11_06_2.set('fieldAliases', {'index': 'index', 'name': 'name', 'url': 'url', 'street_address': 'street_address', 'city': 'city', 'state': 'state', 'zip_code': 'zip_code', 'country': 'country', 'phone_number_1': 'phone_number_1', 'phone_number_2': 'phone_number_2', 'fax_1': 'fax_1', 'fax_2': 'fax_2', 'email_1': 'email_1', 'email_2': 'email_2', 'website': 'website', 'open_hours': 'open_hours', 'latitude': 'latitude', 'longitude': 'longitude', 'facebook': 'facebook', 'twitter': 'twitter', 'instagram': 'instagram', 'pinterest': 'pinterest', 'youtube': 'youtube', });
lyr_wallmart_1.set('fieldImages', {'index': '', 'name': '', 'url': '', 'street_address': '', 'city': '', 'state': '', 'zip_code': '', 'country': '', 'phone_number_1': '', 'phone_number_2': '', 'fax_1': '', 'fax_2': '', 'email_1': '', 'email_2': '', 'website': '', 'open_hours': '', 'latitude': '', 'longitude': '', 'facebook': '', 'twitter': '', 'instagram': '', 'pinterest': '', 'youtube': '', });
lyr_walmart_2018_11_06_2.set('fieldImages', {'index': '', 'name': '', 'url': '', 'street_address': '', 'city': '', 'state': '', 'zip_code': '', 'country': '', 'phone_number_1': '', 'phone_number_2': '', 'fax_1': '', 'fax_2': '', 'email_1': '', 'email_2': '', 'website': '', 'open_hours': '', 'latitude': '', 'longitude': '', 'facebook': '', 'twitter': '', 'instagram': '', 'pinterest': '', 'youtube': '', });
lyr_wallmart_1.set('fieldLabels', {'index': 'no label', 'name': 'no label', 'url': 'no label', 'street_address': 'no label', 'city': 'no label', 'state': 'no label', 'zip_code': 'no label', 'country': 'no label', 'phone_number_1': 'no label', 'phone_number_2': 'no label', 'fax_1': 'no label', 'fax_2': 'no label', 'email_1': 'no label', 'email_2': 'no label', 'website': 'no label', 'open_hours': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'facebook': 'no label', 'twitter': 'no label', 'instagram': 'no label', 'pinterest': 'no label', 'youtube': 'no label', });
lyr_walmart_2018_11_06_2.set('fieldLabels', {'index': 'no label', 'name': 'no label', 'url': 'no label', 'street_address': 'no label', 'city': 'no label', 'state': 'no label', 'zip_code': 'no label', 'country': 'no label', 'phone_number_1': 'no label', 'phone_number_2': 'no label', 'fax_1': 'no label', 'fax_2': 'no label', 'email_1': 'no label', 'email_2': 'no label', 'website': 'no label', 'open_hours': 'no label', 'latitude': 'no label', 'longitude': 'no label', 'facebook': 'no label', 'twitter': 'no label', 'instagram': 'no label', 'pinterest': 'no label', 'youtube': 'no label', });
lyr_walmart_2018_11_06_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});