import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyCabin } from './MyCabin.js';
import { MyPyramid } from './MyPyramid.js';
import { TopHeli } from './TopHeli.js';
/**
 * MyHeli - Class representing a helicopter with animated parts
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyHeli extends CGFobject {
    constructor(scene) {
        super(scene);
        
        this.scene = scene;
        this.body = new MyUnitCube(this.scene);
        this.cabin = new MyCabin(this.scene);
        this.cauda = new MyPyramid(this.scene, 7);
        this.top = new TopHeli(this.scene);
    }
    
   
    
    
    display() {
        this.scene.pushMatrix();
        this.scene.scale(1.5,1,1);
        this.body.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-0.75, -0.5, -0.5);

        this.cabin.display();
        
        this.scene.popMatrix();

        this.scene.pushMatrix();
            this.scene.translate(0.75, 0, 0);
            this.scene.rotate(-Math.PI/2, 0, 0, 1);
            this.scene.scale(0.5, 2, 0.5);
            
            this.cauda.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
            this.scene.scale(1.5,1,1);
            this.scene.translate(-0.5, 0.5, 0);
            
            
            this.top.display();
        this.scene.popMatrix();
    }
}