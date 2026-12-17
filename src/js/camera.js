
import * as THREE from 'three'

export function createCamera(gameWindow){
    const camera = new THREE.PerspectiveCamera(
        75, gameWindow.offsetWidth / gameWindow.offsetHeight, 0.1, 1000
    );

    let cameraRadius = 4;
    let cameraAzimuth = 0;
    let cameraElevation = 0;

    let isMouseDown = false;
    let previousMousePosition = { x: 0, y: 0 };

    updateCameraPosition();

    function onMouseDown(event){
        isMouseDown = true;
        previousMousePosition.x = event.clientX;
        previousMousePosition.y = event.clientY;
    }

    function onMouseUp(){
        isMouseDown = false;
    }

    function onMouseMove(event){
        if (isMouseDown) {
            cameraAzimuth += -(event.clientX - previousMousePosition.x) * 0.5;
            cameraElevation += (event.clientY - previousMousePosition.y) * 0.5;
            cameraElevation = Math.min(180, Math.max(0, cameraElevation));
            updateCameraPosition();
        }

        previousMousePosition.x = event.clientX;
        previousMousePosition.y = event.clientY;
    }

    
        function updateCameraPosition() {
            camera.position.x = cameraRadius *
                Math.sin(cameraAzimuth * Math.PI / 180) *
                Math.cos(cameraElevation * Math.PI / 180);

            camera.position.y = cameraRadius *
                Math.sin(cameraElevation * Math.PI / 180);

            camera.position.z = cameraRadius *
                Math.cos(cameraAzimuth * Math.PI / 180) *
                Math.cos(cameraElevation * Math.PI / 180);

            camera.lookAt(0, 0, 0);
            camera.updateMatrix();
        }


    return {
        camera,
        onMouseDown,
        onMouseUp,
        onMouseMove
    }
}
