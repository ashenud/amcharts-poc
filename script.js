am5.ready(function () {
  var root = am5.Root.new('chartdiv');
  root.setThemes([am5themes_Animated.new(root)]);

  var chart = root.container.children.push(
    am5map.MapChart.new(root, {
      panX: 'rotateX',
      panY: 'rotateY',
      projection: am5map.geoOrthographic(),
      zoomLevel: 0.9,
    })
  );

  chart.set('rotationX', 70.7); // negative of longitude
  chart.set('rotationY', -18.5); // negative of latitude

  var backgroundSeries = chart.series.push(am5map.MapPolygonSeries.new(root, {}));
  backgroundSeries.mapPolygons.template.setAll({
    fill: am5.color(0x6e6fff), // light bluish background matching your gradient
    fillOpacity: 0.5, // fully visible
    strokeOpacity: 0, // no border
  });
  backgroundSeries.data.push({
    geometry: am5map.getGeoRectangle(90, 180, -90, -180),
  });

  // Countries series with white fill
  var polygonSeries = chart.series.push(
    am5map.MapPolygonSeries.new(root, {
      geoJSON: am5geodata_worldLow,
    })
  );

  polygonSeries.mapPolygons.template.setAll({
    fill: am5.color(0xffffff), // white fill for countries
    stroke: am5.color(0xc0c0c0), // optional border color
    strokeWidth: 0.5,
    fillOpacity: 1,
  });

  var pointSeries = chart.series.push(am5map.MapPointSeries.new(root, {}));

  pointSeries.bullets.push(function (root, series, dataItem) {
    // Container for bullet
    var container = am5.Container.new(root, {
      width: 120,
      layout: root.horizontalLayout,
      centerX: am5.p50,
      centerY: am5.p50,
      padding: 4,
    });

    // Home icon using Picture (SVG)
    container.children.push(
      am5.Picture.new(root, {
        width: 16,
        height: 16,
        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FF621F'%3E%3Cpath d='M12 3l10 9h-3v9h-6v-6h-2v6H5v-9H2l10-9z'/%3E%3C/svg%3E",
      })
    );

    // Text container
    var textContainer = container.children.push(
      am5.Container.new(root, {
        layout: root.verticalLayout,
        paddingLeft: 4,
      })
    );

    // City name
    var titleLabel = textContainer.children.push(
      am5.Label.new(root, {
        fontSize: 12,
        fill: am5.color(0x000000),
      })
    );
    titleLabel.adapters.add('text', function (text, target) {
      return dataItem.dataContext.title;
    });

    // User count
    var countLabel = textContainer.children.push(
      am5.Label.new(root, {
        fontSize: 11,
        fill: am5.color(0x555555),
      })
    );
    countLabel.adapters.add('text', function (text, target) {
      return 'Users: ' + dataItem.dataContext.userCount;
    });

    return am5.Bullet.new(root, {
      sprite: container,
    });
  });

  // Example data
  pointSeries.data.setAll([
    { geometry: { type: 'Point', coordinates: [-77.0369, 38.9072] }, title: 'Washington D.C.', userCount: 120 },
    { geometry: { type: 'Point', coordinates: [-74.006, 40.7128] }, title: 'New York', userCount: 340 },
    { geometry: { type: 'Point', coordinates: [-118.2437, 34.0522] }, title: 'Los Angeles', userCount: 220 },
  ]);

  chart.appear(1000, 100);
});
