import {
    Terrain,
    Viewer,
    createOsmBuildingsAsync,
    Ion,
} from "cesium";

import "./style.css";
import * as Cesium from "cesium";

Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;

const viewer = new Viewer("cesiumContainer", {
    terrain: Terrain.fromWorldTerrain(),
    shadows: true,
});

const pinBuilder = new Cesium.PinBuilder();

let addingMarker = false;
let markerName = "Marker";

document
    .getElementById("addMarker")
    .addEventListener("click", () => {

        markerName = prompt(
            "Name des Markers:"
        );

        if (!markerName) {
            markerName = "Marker";
        }

        addingMarker = true;

    });



const handler =
    new Cesium.ScreenSpaceEventHandler(
        viewer.scene.canvas
    );


handler.setInputAction(function(click) {


    if (!addingMarker) {
        return;
    }


    const position =
        viewer.scene.pickPosition(
            click.position
        );


    if (!Cesium.defined(position)) {
        return;
    }


    viewer.entities.add({

        position: position,

        billboard: {

            image:
                pinBuilder
                    .fromColor(
                        Cesium.Color.RED,
                        48
                    )
                    .toDataURL(),

            verticalOrigin:
            Cesium.VerticalOrigin.BOTTOM,

        },


        label: {

            text: markerName,

            font: "16px sans-serif",

            fillColor:
            Cesium.Color.WHITE,

            outlineColor:
            Cesium.Color.BLACK,

            outlineWidth: 3,

            style:
            Cesium.LabelStyle.FILL_AND_OUTLINE,

            verticalOrigin:
            Cesium.VerticalOrigin.BOTTOM,

            pixelOffset:
                new Cesium.Cartesian2(0, -50)
        }

    });


    addingMarker = false;


}, Cesium.ScreenSpaceEventType.LEFT_CLICK);

viewer.scene.verticalExaggeration = 3.0;
viewer.scene.verticalExaggerationRelativeHeight = 0.0;

createOsmBuildingsAsync().then((buildingTileset) => {
    viewer.scene.primitives.add(buildingTileset);
});

// ----------------------
// Tileset laden
// ----------------------

const heightShader = new Cesium.CustomShader({
    lightingModel: Cesium.LightingModel.UNLIT,

    fragmentShaderText: `
        void fragmentMain(
            FragmentInput fsInput,
            inout czm_modelMaterial material
        )
        {
            float h = fsInput.attributes.positionMC.z;

            // Stadtmodell testen
            float t = clamp(h / 50.0, 0.0, 1.0);

            vec3 blue  = vec3(0.0, 0.0, 1.0);
            vec3 green = vec3(0.0, 1.0, 0.0);
            vec3 red   = vec3(1.0, 0.0, 0.0);


            if (t < 0.5)
            {
                material.diffuse =
                    mix(blue, green, t * 2.0);
            }
            else
            {
                material.diffuse =
                    mix(green, red, (t - 0.5) * 2.0);
            }
        }
    `
});


const tileset =
    await Cesium.Cesium3DTileset.fromIonAssetId(
        4943983,
        {
            customShader: heightShader,
        }
    );

viewer.scene.primitives.add(tileset);

viewer.scene.globe.depthTestAgainstTerrain = true;

await viewer.flyTo(tileset);

// ----------------------
// Höhensteuerung
// ----------------------

const viewModel = {
    height: 0,
    exaggeration: 1.0,
};

function updateExaggeration() {
    viewer.scene.verticalExaggeration =
        Number(viewModel.exaggeration);
}

Cesium.knockout.track(viewModel);

const toolbar = document.getElementById("toolbar");

if (toolbar) {
    Cesium.knockout.applyBindings(viewModel, toolbar);
}
updateExaggeration();

Cesium.knockout
    .getObservable(viewModel, "height")
    .subscribe(function (height) {
        height = Number(height);

        if (isNaN(height)) {
            return;
        }

        const cartographic =
            Cesium.Cartographic.fromCartesian(
                tileset.boundingSphere.center
            );

        const surface =
            Cesium.Cartesian3.fromRadians(
                cartographic.longitude,
                cartographic.latitude,
                0.0
            );

        const offset =
            Cesium.Cartesian3.fromRadians(
                cartographic.longitude,
                cartographic.latitude,
                height
            );

        const translation =
            Cesium.Cartesian3.subtract(
                offset,
                surface,
                new Cesium.Cartesian3()
            );

        tileset.modelMatrix =
            Cesium.Matrix4.fromTranslation(
                translation
            );
    });

Cesium.knockout
    .getObservable(viewModel, "exaggeration")
    .subscribe(updateExaggeration);