import {
    Cartesian3,
    Math as CesiumMath,
    Terrain,
    Viewer,
    createOsmBuildingsAsync, Ion,
} from "cesium";
// widgets.css is injected automatically by vite-plugin-cesium.
import "./style.css";

// Cesium Ion token is read from the environment (see .env.local).
// Set VITE_CESIUM_ION_TOKEN there; never commit a real token to git.
Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJmNWY4MDdjNi01MTM3LTQ4YzAtOTY3NC1lYTI0MGRkNzY2NDciLCJpZCI6MjYwMzEwLCJzdWIiOiJXYXNoZWRfVmFsZSIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJTdHV0dGdhcnRfTWl0dGUiLCJpYXQiOjE3ODE1MzQzMTF9.Fz84-npg9SEiaIEPNMAwSmqw7sUxgrVrWejDBjdPg0M";

// Initialize the Cesium Viewer in the HTML element with the `cesiumContainer` ID.
const viewer = new Viewer("cesiumContainer", {
    terrain: Terrain.fromWorldTerrain(),
});

// Fly the camera to San Francisco at the given longitude, latitude, and height.
viewer.camera.flyTo({
    destination: Cartesian3.fromDegrees(-122.4175, 37.655, 400),
    orientation: {
        heading: CesiumMath.toRadians(0.0),
        pitch: CesiumMath.toRadians(-15.0),
    },
});

// Add Cesium OSM Buildings, a global 3D buildings layer.
createOsmBuildingsAsync().then((buildingTileset) => {
    viewer.scene.primitives.add(buildingTileset);
});
