var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Kecamatan_Lombok_1 = new ol.format.GeoJSON();
var features_Kecamatan_Lombok_1 = format_Kecamatan_Lombok_1.readFeatures(json_Kecamatan_Lombok_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kecamatan_Lombok_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kecamatan_Lombok_1.addFeatures(features_Kecamatan_Lombok_1);
var lyr_Kecamatan_Lombok_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kecamatan_Lombok_1, 
                style: style_Kecamatan_Lombok_1,
                popuplayertitle: 'Kecamatan_Lombok',
                interactive: true,
                title: '<img src="styles/legend/Kecamatan_Lombok_1.png" /> Kecamatan_Lombok'
            });
var format_KSNT_2 = new ol.format.GeoJSON();
var features_KSNT_2 = format_KSNT_2.readFeatures(json_KSNT_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KSNT_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KSNT_2.addFeatures(features_KSNT_2);
var lyr_KSNT_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KSNT_2, 
                style: style_KSNT_2,
                popuplayertitle: 'KSNT',
                interactive: true,
                title: '<img src="styles/legend/KSNT_2.png" /> KSNT'
            });
var format_Pola_Ruang_3 = new ol.format.GeoJSON();
var features_Pola_Ruang_3 = format_Pola_Ruang_3.readFeatures(json_Pola_Ruang_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pola_Ruang_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pola_Ruang_3.addFeatures(features_Pola_Ruang_3);
var lyr_Pola_Ruang_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pola_Ruang_3, 
                style: style_Pola_Ruang_3,
                popuplayertitle: 'Pola_Ruang',
                interactive: true,
    title: 'Pola_Ruang<br />\
    <img src="styles/legend/Pola_Ruang_3_0.png" /> Kawasan Konservasi Lainnya<br />\
    <img src="styles/legend/Pola_Ruang_3_1.png" /> Pencadangan/Indikasi Kawasan Konservasi<br />\
    <img src="styles/legend/Pola_Ruang_3_2.png" /> Suaka<br />\
    <img src="styles/legend/Pola_Ruang_3_3.png" /> Taman<br />\
    <img src="styles/legend/Pola_Ruang_3_4.png" /> Zona Dumping Area<br />\
    <img src="styles/legend/Pola_Ruang_3_5.png" /> Zona Pariwisata<br />\
    <img src="styles/legend/Pola_Ruang_3_6.png" /> Zona Pelabuhan Laut<br />\
    <img src="styles/legend/Pola_Ruang_3_7.png" /> Zona Pelabuhan Perikanan<br />\
    <img src="styles/legend/Pola_Ruang_3_8.png" /> Zona Pengelolaan Ekosistem Pesisir<br />\
    <img src="styles/legend/Pola_Ruang_3_9.png" /> Zona Perikanan Budidaya<br />\
    <img src="styles/legend/Pola_Ruang_3_10.png" /> Zona Perikanan Tangkap<br />\
    <img src="styles/legend/Pola_Ruang_3_11.png" /> Zona Permukiman<br />' });
var format_Area_PKKPRL_Lombok_4 = new ol.format.GeoJSON();
var features_Area_PKKPRL_Lombok_4 = format_Area_PKKPRL_Lombok_4.readFeatures(json_Area_PKKPRL_Lombok_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Area_PKKPRL_Lombok_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Area_PKKPRL_Lombok_4.addFeatures(features_Area_PKKPRL_Lombok_4);
var lyr_Area_PKKPRL_Lombok_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Area_PKKPRL_Lombok_4, 
                style: style_Area_PKKPRL_Lombok_4,
                popuplayertitle: 'Area_PKKPRL_Lombok',
                interactive: true,
                title: '<img src="styles/legend/Area_PKKPRL_Lombok_4.png" /> Area_PKKPRL_Lombok'
            });
var format_Line_PKKPRL_Lombok_5 = new ol.format.GeoJSON();
var features_Line_PKKPRL_Lombok_5 = format_Line_PKKPRL_Lombok_5.readFeatures(json_Line_PKKPRL_Lombok_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Line_PKKPRL_Lombok_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Line_PKKPRL_Lombok_5.addFeatures(features_Line_PKKPRL_Lombok_5);
var lyr_Line_PKKPRL_Lombok_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Line_PKKPRL_Lombok_5, 
                style: style_Line_PKKPRL_Lombok_5,
                popuplayertitle: 'Line_PKKPRL_Lombok',
                interactive: true,
                title: '<img src="styles/legend/Line_PKKPRL_Lombok_5.png" /> Line_PKKPRL_Lombok'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Kecamatan_Lombok_1.setVisible(true);lyr_KSNT_2.setVisible(true);lyr_Pola_Ruang_3.setVisible(true);lyr_Area_PKKPRL_Lombok_4.setVisible(true);lyr_Line_PKKPRL_Lombok_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Kecamatan_Lombok_1,lyr_KSNT_2,lyr_Pola_Ruang_3,lyr_Area_PKKPRL_Lombok_4,lyr_Line_PKKPRL_Lombok_5];
lyr_Kecamatan_Lombok_1.set('fieldAliases', {'KDCPUM': 'KDCPUM', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', });
lyr_KSNT_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'SBDATA': 'SBDATA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Pola_Ruang_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'LUASHA': 'LUASHA', 'SBDATA': 'SBDATA', 'PERAIRAN': 'PERAIRAN', 'X': 'X', 'Y': 'Y', 'JNSRPR': 'JNSRPR', 'WKLPR': 'WKLPR', 'WKMHA': 'WKMHA', 'DLKP': 'DLKP', 'TSS': 'TSS', 'HANKAM': 'HANKAM', 'DLPI': 'DLPI', 'PSSA': 'PSSA', 'PKBL': 'PKBL', 'MBL': 'MBL', 'KS': 'KS', 'WKOPP': 'WKOPP', 'ORDE01': 'ORDE01', 'KODKWS': 'KODKWS', 'RANJAU': 'RANJAU', 'MIGAS': 'MIGAS', 'WPMB': 'WPMB', 'APKI': 'APKI', 'EBSA': 'EBSA', 'EP': 'EP', 'RZKSN': 'RZKSN', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Area_PKKPRL_Lombok_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FCODE': 'FCODE', 'NAMOBJ': 'NAMOBJ', 'SRS_ID': 'SRS_ID', 'NO_PETA': 'NO_PETA', 'JENIS': 'JENIS', 'KATEGORI': 'KATEGORI', 'NO_KKPRL': 'NO_KKPRL', 'NAMA_SUBJ': 'NAMA_SUBJ', 'ALAMAT': 'ALAMAT', 'KEGIATAN': 'KEGIATAN', 'STATUS_PM': 'STATUS_PM', 'PROVINSI': 'PROVINSI', 'PERAIRAN': 'PERAIRAN', 'LUAS_HA': 'LUAS_HA', 'KEDALAMAN': 'KEDALAMAN', 'TERBIT': 'TERBIT', 'BERLAKU': 'BERLAKU', 'PENERBIT': 'PENERBIT', 'KBLI': 'KBLI', 'REMARK': 'REMARK', 'LAMPIRAN': 'LAMPIRAN', 'X': 'X', 'Y': 'Y', 'Maps': 'Maps', 'No': 'No', });
lyr_Line_PKKPRL_Lombok_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'FCODE': 'FCODE', 'NAMOBJ': 'NAMOBJ', 'SRS_ID': 'SRS_ID', 'NO_PETA': 'NO_PETA', 'JENIS': 'JENIS', 'KATEGORI': 'KATEGORI', 'NO_KKPRL': 'NO_KKPRL', 'NAMA_SUBJ': 'NAMA_SUBJ', 'ALAMAT': 'ALAMAT', 'KEGIATAN': 'KEGIATAN', 'STATUS_PM': 'STATUS_PM', 'PROVINSI': 'PROVINSI', 'PERAIRAN': 'PERAIRAN', 'PANJANG_KM': 'PANJANG_KM', 'KEDALAMAN': 'KEDALAMAN', 'TERBIT': 'TERBIT', 'BERLAKU': 'BERLAKU', 'PENERBIT': 'PENERBIT', 'KBLI': 'KBLI', 'REMARK': 'REMARK', 'LAMPIRAN': 'LAMPIRAN', });
lyr_Kecamatan_Lombok_1.set('fieldImages', {'KDCPUM': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', });
lyr_KSNT_2.set('fieldImages', {'OBJECTID': '', 'NAMOBJ': '', 'REMARK': '', 'SBDATA': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_Pola_Ruang_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'LUASHA': 'TextEdit', 'SBDATA': 'TextEdit', 'PERAIRAN': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'JNSRPR': 'TextEdit', 'WKLPR': 'TextEdit', 'WKMHA': 'TextEdit', 'DLKP': 'TextEdit', 'TSS': 'TextEdit', 'HANKAM': 'TextEdit', 'DLPI': 'TextEdit', 'PSSA': 'TextEdit', 'PKBL': 'TextEdit', 'MBL': 'TextEdit', 'KS': 'TextEdit', 'WKOPP': 'TextEdit', 'ORDE01': 'TextEdit', 'KODKWS': 'TextEdit', 'RANJAU': 'TextEdit', 'MIGAS': 'TextEdit', 'WPMB': 'TextEdit', 'APKI': 'TextEdit', 'EBSA': 'TextEdit', 'EP': 'TextEdit', 'RZKSN': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Area_PKKPRL_Lombok_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'FCODE': 'TextEdit', 'NAMOBJ': 'TextEdit', 'SRS_ID': 'TextEdit', 'NO_PETA': 'TextEdit', 'JENIS': 'TextEdit', 'KATEGORI': 'TextEdit', 'NO_KKPRL': 'TextEdit', 'NAMA_SUBJ': 'TextEdit', 'ALAMAT': 'TextEdit', 'KEGIATAN': 'TextEdit', 'STATUS_PM': 'TextEdit', 'PROVINSI': 'TextEdit', 'PERAIRAN': 'TextEdit', 'LUAS_HA': 'TextEdit', 'KEDALAMAN': 'TextEdit', 'TERBIT': 'DateTime', 'BERLAKU': 'TextEdit', 'PENERBIT': 'TextEdit', 'KBLI': 'TextEdit', 'REMARK': 'TextEdit', 'LAMPIRAN': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Maps': 'TextEdit', 'No': 'TextEdit', });
lyr_Line_PKKPRL_Lombok_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'FCODE': 'TextEdit', 'NAMOBJ': 'TextEdit', 'SRS_ID': 'TextEdit', 'NO_PETA': 'TextEdit', 'JENIS': 'TextEdit', 'KATEGORI': 'TextEdit', 'NO_KKPRL': 'TextEdit', 'NAMA_SUBJ': 'TextEdit', 'ALAMAT': 'TextEdit', 'KEGIATAN': 'TextEdit', 'STATUS_PM': 'TextEdit', 'PROVINSI': 'TextEdit', 'PERAIRAN': 'TextEdit', 'PANJANG_KM': 'TextEdit', 'KEDALAMAN': 'TextEdit', 'TERBIT': 'DateTime', 'BERLAKU': 'TextEdit', 'PENERBIT': 'TextEdit', 'KBLI': 'TextEdit', 'REMARK': 'TextEdit', 'LAMPIRAN': 'TextEdit', });
lyr_Kecamatan_Lombok_1.set('fieldLabels', {'KDCPUM': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'WADMKC': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', });
lyr_KSNT_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'SBDATA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Pola_Ruang_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'LUASHA': 'no label', 'SBDATA': 'no label', 'PERAIRAN': 'no label', 'X': 'no label', 'Y': 'no label', 'JNSRPR': 'no label', 'WKLPR': 'no label', 'WKMHA': 'no label', 'DLKP': 'no label', 'TSS': 'no label', 'HANKAM': 'no label', 'DLPI': 'no label', 'PSSA': 'no label', 'PKBL': 'no label', 'MBL': 'no label', 'KS': 'no label', 'WKOPP': 'no label', 'ORDE01': 'no label', 'KODKWS': 'no label', 'RANJAU': 'no label', 'MIGAS': 'no label', 'WPMB': 'no label', 'APKI': 'no label', 'EBSA': 'no label', 'EP': 'no label', 'RZKSN': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Area_PKKPRL_Lombok_4.set('fieldLabels', {'OBJECTID': 'no label', 'FCODE': 'no label', 'NAMOBJ': 'no label', 'SRS_ID': 'no label', 'NO_PETA': 'no label', 'JENIS': 'no label', 'KATEGORI': 'no label', 'NO_KKPRL': 'no label', 'NAMA_SUBJ': 'no label', 'ALAMAT': 'no label', 'KEGIATAN': 'no label', 'STATUS_PM': 'no label', 'PROVINSI': 'no label', 'PERAIRAN': 'no label', 'LUAS_HA': 'no label', 'KEDALAMAN': 'no label', 'TERBIT': 'no label', 'BERLAKU': 'no label', 'PENERBIT': 'no label', 'KBLI': 'no label', 'REMARK': 'no label', 'LAMPIRAN': 'no label', 'X': 'no label', 'Y': 'no label', 'Maps': 'no label', 'No': 'no label', });
lyr_Line_PKKPRL_Lombok_5.set('fieldLabels', {'OBJECTID': 'no label', 'FCODE': 'no label', 'NAMOBJ': 'no label', 'SRS_ID': 'no label', 'NO_PETA': 'no label', 'JENIS': 'no label', 'KATEGORI': 'no label', 'NO_KKPRL': 'no label', 'NAMA_SUBJ': 'no label', 'ALAMAT': 'no label', 'KEGIATAN': 'no label', 'STATUS_PM': 'no label', 'PROVINSI': 'no label', 'PERAIRAN': 'no label', 'PANJANG_KM': 'no label', 'KEDALAMAN': 'no label', 'TERBIT': 'no label', 'BERLAKU': 'no label', 'PENERBIT': 'no label', 'KBLI': 'no label', 'REMARK': 'no label', 'LAMPIRAN': 'no label', });
lyr_Line_PKKPRL_Lombok_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});