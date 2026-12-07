import React, {useRef, useEffect} from 'react';
import Map from 'ol/Map';
import TileLayer from 'ol/Layer/Tile';
import OSM from 'ol/source/OSM';
import View from 'ol/View';
import {useGeographic} from 'ol/proj';

function MapComponent() {

    const mapRef = useRef(null);

    useGeographic();

    useEffect(()=>{
        const map = new Map({
            target: mapRef.current,
            layers: [new TileLayer({source: new OSM()}),],
            view: new View(
                {
                    center: [21,52.23], zoom: 6
                }
            )
        })

    },[])

    return (
        <div className='mapComponent' ref={mapRef} style={{height: '100vh'}}></div>
    );
}
export default MapComponent;