import {CGFobject} from '../lib/CGF.js';
import {MyTriangle} from "./MyTriangle.js";

/**
 * MyFire
 * @constructor
 * @param scene - Reference to MyFire object
 */
export class MyFire extends CGFobject {
    constructor(scene) {
        super(scene);
        this.fire = new MyTriangle(this.scene);
        this.sizes = [];
        this.positions = [];
        this.angles = [];
        
        this.initSize();
        this.initPositions();
        this.initAngles();
    }

    initAngles(){
        for (let i = 0; i < 30; i++) {
            this.angles[i] = Math.floor(Math.random() * 181); 
        }
    }

    initSize(){
        for (let i = 0; i < 30; i++) {
            this.sizes[i] = Math.floor(Math.random() * 11) + 10; 
        }
    }

    initPositions(){
        for (let i = 0; i < 30; i++) {

            this.positions[i] = {
                x: Math.floor(Math.random() * 16),  
                y: 0,  
                z: Math.floor(Math.random() * 16)    
            };
        }
    }

    display(){
        for (let i = 0; i < 30; i++) {
          
            this.scene.pushMatrix();
                
                this.scene.translate(
                    this.positions[i].x,
                    0,
                    this.positions[i].z
                );
                this.scene.rotate(this.angles[i] * Math.PI / 180, 0, 1, 0);
                this.scene.scale(this.sizes[i], this.sizes[i], this.sizes[i]);
                this.scene.translate(0, 0.5, 0);
                this.fire.display();
        
            this.scene.popMatrix();
        }
    }
}

