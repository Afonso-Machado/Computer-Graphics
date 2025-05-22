import {CGFobject} from '../lib/CGF.js';
import {MyTriangle} from "./MyTriangle.js";

/**
 * MyFire
 * @constructor
 * @param scene - Reference to MyFire object
 */
export class MyFire extends CGFobject {
    constructor(scene, flame_number) {
        super(scene);
        this.fire = new MyTriangle(this.scene, 10);
        this.sizes = [];
        this.positions = [];
        this.angles = [];
        this.randomOffsets = [];
        this.flame_number = flame_number;
        
        this.initSize();
        this.initPositions();
        this.initAngles();
        this.initRandom();
    }

    initAngles(){
        for (let i = 0; i < this.flame_number; i++) {
            this.angles[i] = Math.floor(Math.random() * 181); 
        }
    }

    initSize(){
        for (let i = 0; i < this.flame_number; i++) {
            this.sizes[i] = Math.floor(Math.random() * 11) + 10; 
        }
    }

    initPositions(){
        for (let i = 0; i < this.flame_number; i++) {

            this.positions[i] = {
                x: Math.floor(Math.random() * 16),  
                y: 0,  
                z: Math.floor(Math.random() * 16)    
            };
        }
    }

    initRandom(){
        for (let i = 0; i < this.flame_number; i++) {
            this.randomOffsets[i] = Math.random();
        }
    }

    display(){
        for (let i = 0; i < this.flame_number; i++) {
            
            // Update shader random value
            this.scene.shaders[this.scene.FIRE_SHADER].setUniformsValues({ randomOffset: this.randomOffsets[i] });

            this.scene.pushMatrix();
                
                this.scene.translate(
                    this.positions[i].x,
                    0,
                    this.positions[i].z
                );
                this.scene.rotate(this.angles[i] * Math.PI / 180, 0, 1, 0);
                this.scene.scale(this.sizes[i], this.sizes[i], this.sizes[i]);
                this.scene.translate(0, -(1 / 10), 0);
                this.fire.display();
        
            this.scene.popMatrix();
        }
    }
}

