import {CGFobject, CGFappearance} from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
/**
* MyShpere
* @constructor
*/ 
export class MyPanorama extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.sphere = new MySphere(scene, 50, 50, true);
        this.initMaterial(scene, texture);
    }
    
    initMaterial(scene, texture) {
        this.panoramaMaterial = new CGFappearance(scene);
        this.panoramaMaterial.setEmission(1.0, 1.0, 1.0, 1.0);
        this.panoramaMaterial.setTexture(texture);
    }
    
    display() {
        this.scene.pushMatrix();
        
        this.scene.translate(
            this.scene.camera.position[0],
            this.scene.camera.position[1],
            this.scene.camera.position[2]
        );
        
        this.scene.scale(200, 200, 200);
        this.panoramaMaterial.apply();
        this.sphere.display();
        
        this.scene.popMatrix();
    }
    
}


