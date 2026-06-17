(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),Cesium.Ion.defaultAccessToken=`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI5OWIxNGVjMS05YTgxLTQ4ZTItODBhOS0xMjk0MDUzZTNiZTMiLCJpZCI6MjYwMzEwLCJzdWIiOiJXYXNoZWRfVmFsZSIsImlzcyI6Imh0dHBzOi8vYXBpLmNlc2l1bS5jb20iLCJhdWQiOiJTdHV0dGdhcnRfTWl0dGUiLCJpYXQiOjE3ODE3MTEzNTh9.U7KC-HiPQ8hbjpEgCVaCYhWNsgmG1hspPbjHemasYx0`;var e=new Cesium.Viewer(`cesiumContainer`,{terrain:Cesium.Terrain.fromWorldTerrain(),shadows:!0}),t=new Cesium.PinBuilder,n=!1,r=`Marker`;document.getElementById(`addMarker`).addEventListener(`click`,()=>{r=prompt(`Name des Markers:`),r||=`Marker`,n=!0}),new Cesium.ScreenSpaceEventHandler(e.scene.canvas).setInputAction(function(i){if(!n)return;let a=e.scene.pickPosition(i.position);Cesium.defined(a)&&(e.entities.add({position:a,billboard:{image:t.fromColor(Cesium.Color.RED,48).toDataURL(),verticalOrigin:Cesium.VerticalOrigin.BOTTOM},label:{text:r,font:`16px sans-serif`,fillColor:Cesium.Color.WHITE,outlineColor:Cesium.Color.BLACK,outlineWidth:3,style:Cesium.LabelStyle.FILL_AND_OUTLINE,verticalOrigin:Cesium.VerticalOrigin.BOTTOM,pixelOffset:new Cesium.Cartesian2(0,-50)}}),n=!1)},Cesium.ScreenSpaceEventType.LEFT_CLICK),e.scene.verticalExaggeration=3,e.scene.verticalExaggerationRelativeHeight=0,Cesium.createOsmBuildingsAsync().then(t=>{e.scene.primitives.add(t)});var i=new Cesium.CustomShader({lightingModel:Cesium.LightingModel.UNLIT,fragmentShaderText:`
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
    `}),a=await Cesium.Cesium3DTileset.fromIonAssetId(4943983,{customShader:i});e.scene.primitives.add(a),e.scene.globe.depthTestAgainstTerrain=!0,await e.flyTo(a);var o={height:0,exaggeration:1};function s(){e.scene.verticalExaggeration=Number(o.exaggeration)}Cesium.knockout.track(o);var c=document.getElementById(`toolbar`);c&&Cesium.knockout.applyBindings(o,c),s(),Cesium.knockout.getObservable(o,`height`).subscribe(function(e){if(e=Number(e),isNaN(e))return;let t=Cesium.Cartographic.fromCartesian(a.boundingSphere.center),n=Cesium.Cartesian3.fromRadians(t.longitude,t.latitude,0),r=Cesium.Cartesian3.fromRadians(t.longitude,t.latitude,e),i=Cesium.Cartesian3.subtract(r,n,new Cesium.Cartesian3);a.modelMatrix=Cesium.Matrix4.fromTranslation(i)}),Cesium.knockout.getObservable(o,`exaggeration`).subscribe(s);