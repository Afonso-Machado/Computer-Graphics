import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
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
    constructor(scene, pos_x, pos_y, pos_z, rotation_y, velocity) {
        super(scene);
        
        // Field Initialization
        this.scene = scene;
        this.pos_x = pos_x;
        this.pos_y = pos_y;
        this.pos_z = pos_z;
        this.rotation_y = rotation_y;
        this.velocity = velocity;

        this.lastUpdateTime = Date.now();
        this.startPosX = pos_x;
        this.startPosY = pos_y;
        this.startPosZ = pos_z;

        // Lake Related
        this.isWaterBucketEmpty = false;
        this.lakePosX = null;
        this.lakePosY = null;
        this.lakePosZ = null;
        
        // Flight Related
        this.state = "INITIAL";
        this.cruiseAltitude = 20 + this.pos_y;

        this.isReturningToBase = false;
        this.returnSpeed = 2.5;
        
        // Member shapes
        this.body = new MyUnitCube(this.scene);
        this.cabin = new MyCabin(this.scene);
        this.cauda = new MyPyramid(this.scene, 7);
        this.top = new TopHeli(this.scene);
        this.MyCylinder = new MyCylinder(this.scene, 8, 1);
        this.propreler = new MyQuad(this.scene);
        this.rotor = new MyPrism(this.scene, 6, 1);
        
        this.initTexture();
    }
    
    // Initialization Methods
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

    setLakePosition(lakePosX, lakePosY, lakePosZ) {
        this.lakePosX = lakePosX;
        this.lakePosY = lakePosY;
        this.lakePosZ = lakePosZ;
    };

    updatePosition(t) {
        
        const delta_t = t - this.lastUpdateTime;
        this.lastUpdateTime = t;
        
        this.pos_x += this.velocity[0] * delta_t / 1000;
        this.pos_y += this.velocity[1] * delta_t / 1000;
        this.pos_z += this.velocity[2] * delta_t / 1000;
        
        switch (this.state) {
            case "TAKING_OFF":
                if (this.pos_y >= this.cruiseAltitude) {
                    this.pos_y = this.cruiseAltitude;
                    this.velocity[1] = 0;
                    this.state = "FLIGHT";
                }
                
                break;
            case "RETURNING_TO_BASE":
                const dirX = this.startPosX - this.pos_x;
                const dirZ = this.startPosZ - this.pos_z;

                let angleRad = Math.atan2(dirX, dirZ); 
                let angleDeg = angleRad * (180 / Math.PI); 


                let diff = angleDeg - this.rotation_y;

                
                diff = ((diff + 180) % 360) - 180;

                
                if (Math.abs(diff) < 1) {
                    this.rotation_y = this.targetRotation;
                    
                    const rad = this.rotation_y * Math.PI / 180;
                    const returnSpeed = 5; 
                    this.velocity[0] = -Math.cos(rad) * returnSpeed;
                    this.velocity[1] = 0;
                    this.velocity[2] = Math.sin(rad) * returnSpeed;
                    
                } else {
                
                    const turnSpeed = 2;
                    if (diff > 0) {
                        this.turn(turnSpeed);
                    } else {
                        this.turn(-turnSpeed);
                    }
                }

                
                const distance = Math.sqrt(dirX * dirX + 0 + dirZ * dirZ);
        
                if (distance < 0.5) { 
                    this.pos_x = this.startPosX;
                    this.pos_z = this.startPosZ;
        
                    this.velocity = [0, 0, 0];
                    this.isReturningToBase = false;
                    this.state = "INITIAL";
                } else {
                    const dir_normalized = [dirX / distance, 0, dirZ / distance];
        
                    this.velocity[0] = dir_normalized[0] * this.returnSpeed;
                    this.velocity[2] = dir_normalized[2] * this.returnSpeed;
                }    

                break;
        }

    }

    isOverLake() {
        const lakeRadius = 0.1;

        return
            pos_x >= (lakePosX - lakeRadius) && pos_x <= (lakePosX + lakeRadius) &&
            pos_z >= (lakePosZ - lakeRadius) && pos_z <= (lakePosZ + lakeRadius);
    }
    
    getModuleVelocity() {
        return Math.sqrt(this.velocity[0] * this.velocity[0] + this.velocity[1] * this.velocity[1] + this.velocity[2] * this.velocity[2]);
    }

    turn(v) {
        // Change rotation angle (in degrees)
        this.rotation_y += v;
        const rad = this.rotation_y * Math.PI / 180;

        // Update velocity direction while not changing its module
        const speed = this.getModuleVelocity();
        this.velocity[0] = speed * -Math.cos(rad);
        this.velocity[2] = speed * Math.sin(rad);
    }

    accelarate(v) {
        const speed = this.getModuleVelocity();
        
        const rad = this.rotation_y * Math.PI / 180;

        let newSpeed = speed + v;
        if (newSpeed < 0) newSpeed = 0;

        this.velocity[0] = -Math.cos(rad) * newSpeed;
        this.velocity[1] = 0;
        this.velocity[2] = Math.sin(rad) * newSpeed;
    }

    resetPosition() {
        this.rotation_y = 0;
        this.velocity = [0,0,0];

        this.pos_x = this.startPosX;
        this.pos_y = this.startPosY;
        this.pos_z = this.startPosZ;

        this.state = "INITIAL";
    }

    takeOff() {
        this.velocity[1] = 30;
        this.state = "TAKING_OFF";
    }

    backToBase() {
        this.velocity = [0, 0, 0];
        this.state = "RETURNING_TO_BASE";
    }

    display() {
        this.scene.pushMatrix();
        
        this.scene.translate(this.pos_x, this.pos_y, this.pos_z);
        this.scene.scale(3,3,3);
        this.scene.rotate(this.rotation_y*(Math.PI/180), 0, 1, 0);

        this.scene.pushMatrix();
        this.scene.scale(2,1,1);
        this.bodyMaterial.apply();
        this.body.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-1, -0.5, -0.5);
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

        // Landing Gear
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
        
        this.scene.popMatrix();
    }

    
}