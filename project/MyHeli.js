import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyCabin } from './MyCabin.js';
import { MyPyramid } from './MyPyramid.js';
import { TopHeli } from './TopHeli.js';
import { MyPrism } from './MyPrism.js';
import { MyQuad } from './MyQuad.js';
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
        this.MyCylinder = new MyCylinder(this.scene, 8, 1);
        this.propreler = new MyQuad(this.scene);
        this.rotor = new MyPrism(this.scene, 6, 1);
        this.initTexture();
    }
    
   initTexture() {
    this.bodyMaterial = new CGFappearance(this.scene);
    this.bodyMaterial.setAmbient(1 , 1, 1, 1);
    this.bodyMaterial.setDiffuse(1 ,1,1,  1);

    this.cabinMaterial = new CGFappearance(this.scene);
    this.cabinMaterial.setAmbient(0.8,0.1,0.1, 1);
    this.cabinMaterial.setDiffuse(0.8 ,0.1, 0.1, 1);

    this.proprelerMaterial = new CGFappearance(this.scene);
    this.proprelerMaterial.setAmbient(0,0,0, 1);
    this.proprelerMaterial.setDiffuse(0,0,0, 1);
   }
    
    
    display() {
        this.scene.pushMatrix();
        this.scene.scale(2,1,1);
        this.bodyMaterial.apply();
        this.body.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-1, -0.5, -0.5);
        this.cabin.enableNormalViz();
        this.cabinMaterial.apply();
        this.cabin.display();
        
        this.scene.popMatrix();

        this.scene.pushMatrix();
            this.scene.translate(1, 0, 0);
            this.scene.rotate(-Math.PI/2, 0, 0, 1);
            this.scene.scale(0.5, 2, 0.5);
            this.cauda.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
            this.scene.scale(2,1,1);
            this.scene.translate(-0.5, 0.5, 0);
            this.top.enableNormalViz();
            this.top.display();
        this.scene.popMatrix();
        this.scene.pushMatrix();
           

            this.scene.translate(0, 0.9, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.scene.scale(0.1,0.1,0.2);
            this.bodyMaterial.apply();
            this.MyCylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
           
            this.scene.scale(3,1,0.3);
            this.scene.translate(0, 1.1, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.proprelerMaterial.apply();
            this.propreler.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
           
        this.scene.rotate(Math.PI/2, 0, 1, 0);
            this.scene.scale(3,1,0.3);
            this.scene.translate(0, 1.1, 0);
            
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.propreler.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0);
            this.scene.scale(0.4,0.5,0.5);
            this.scene.translate(-0.5, 0, 5.4);
            
            this.scene.rotate(Math.PI/2, 0, 1, 0);
            this.cabinMaterial.apply();
            this.rotor.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0);

            this.scene.translate(-0.1, 0, 2.7);
            
            this.scene.rotate(-Math.PI/2,0, 1, 0);
            this.scene.scale(0.1,0.1,0.2);
            this.bodyMaterial.apply();
            this.MyCylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0);

            this.scene.translate(-0.3, 0, 2.7);
            
            this.scene.scale(1,0.5,0.1);
            
            this.scene.rotate(-Math.PI/2, 0, 1, 0);
            this.proprelerMaterial.apply();
            this.propreler.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0);

            this.scene.translate(-0.3, 0, 2.7);
            
        this.scene.scale(1,0.1,0.5);
            
            this.scene.rotate(Math.PI/2, 0, 1, 0);

            this.propreler.display();
        this.scene.popMatrix();

        //landing gear
        this.scene.pushMatrix();

            this.scene.translate(-0.5, -0.75, -0.25);
            this.scene.scale(0.1,0.3,0.1);
            this.scene.rotate(-Math.PI/2,1, 0, 0);
            this.bodyMaterial.apply();
            this.MyCylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();

            this.scene.translate(0.5, -0.75, 0.25);
            this.scene.scale(0.1,0.3,0.1);
            this.scene.rotate(-Math.PI/2,1, 0, 0);

            this.MyCylinder.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();

        this.scene.translate(-0.5, -0.75, 0.25);
        this.scene.scale(0.1,0.3,0.1);
        this.scene.rotate(-Math.PI/2,1, 0, 0);
        
        this.MyCylinder.display();
    this.scene.popMatrix();

    this.scene.pushMatrix();

    this.scene.translate(0.5, -0.75, -0.25);
    this.scene.scale(0.1,0.3,0.1);
    this.scene.rotate(-Math.PI/2,1, 0, 0);

    this.MyCylinder.display();

    this.scene.popMatrix();

    this.scene.pushMatrix();

        this.scene.translate(0, -0.75, -0.25);
            
        this.scene.scale(2,0.1,0.2);
            
        this.scene.rotate(-Math.PI/2, 1, 0, 0);
        this.bodyMaterial.apply();
        this.propreler.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();

        this.scene.translate(0, -0.75, 0.25);
            
        this.scene.scale(2,0.1,0.2);
            
        this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.propreler.display();
        this.scene.popMatrix();
    
    }

    
}