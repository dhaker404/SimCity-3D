
import * as THREE from 'three'
import { createCamera } from './camera.js'

export function createScene(){
    //Initial scene setup
    const gameWindow = document.getElementById('render-target');
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x777777);

    const { camera, onMouseDown, onMouseUp, onMouseMove } = createCamera(gameWindow);

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(gameWindow.offsetWidth, gameWindow.offsetHeight);
    gameWindow.appendChild(renderer.domElement);

    const boxGeometry = new THREE.BoxGeometry();
    const boxMaterial = new THREE.MeshBasicMaterial({color : 0xff0000});
    const boxMesh = new THREE.Mesh(boxGeometry, boxMaterial);
    scene.add(boxMesh);

    function draw(){
        renderer.render(scene, camera);
    }

    function start(){
        renderer.setAnimationLoop(draw);
    }

    function stop(){
        renderer.setAnimationLoop(null);
    }

    function onMouseDownHandler(event){
        onMouseDown(event);
    }

    function onMouseUpHandler(){
        onMouseUp();
    }

    function onMouseMoveHandler(event){
        onMouseMove(event);
    }

    return{
        start,
        stop,
        onMouseDown: onMouseDownHandler,
        onMouseUp: onMouseUpHandler,
        onMouseMove: onMouseMoveHandler
    }
}
