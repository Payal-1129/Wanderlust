    const map = (window.map = new mapboxgl.Map({
        accessToken:mapToken,
        container:'map',
        center:coordinates,
        zoom: 9,
        style: 'mapbox://styles/mapbox/standard',
    }
    ));
    
    console.log(coordinates);

     const marker1 = new mapboxgl.Marker({color:"red"})
        .setLngLat(coordinates)
        .setPopup(new mapboxgl.Popup({offset: 24})
          .setHTML(`<h4>${listingLocation}</h4><p>Exact location provided </p>`))
        .addTo(map);
