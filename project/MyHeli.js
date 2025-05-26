import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyCylinder } from './MyCylinder.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyCabin } from './MyCabin.js';
import { MyPyramid } from './MyPyramid.js';
import { TopHeli } from './TopHeli.js';
import { MyPrism } from './MyPrism.js';
import { MyQuad } from './MyQuad.js';
import { MyBucket } from './MyBucket.js';
import { MyLake } from './MyLake.js';
import { MySphere } from './MySphere.js';
import { MyWaterDropelet } from './MyWaterDropelet.js';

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
        this.rotation_z = 0;
        this.velocity = velocity;

        this.lastUpdateTime = Date.now();
        this.startPosX = pos_x;
        this.startPosY = pos_y;
        this.startPosZ = pos_z;

        this.bucketOn = false;
        this.bucketHeight = 0;
        this.bucketDescending = false;

        // Lake Related
        this.isWaterBucketEmpty = true;
        this.loadingTime = 0;
        
        // Flight Related
        this.state = "INITIAL";
        this.cruiseAltitude = 40 + this.pos_y;
        this.returnSpeed = 10;
        this.proprelerAng = 0;
        this.proprelerOn = false;
        
        // Member shapes
        this.body = new MyUnitCube(this.scene);
        this.cabin = new MyCabin(this.scene);
        this.cauda = new MyPyramid(this.scene, 7);
        this.top = new TopHeli(this.scene);
        this.MyCylinder = new MyCylinder(this.scene, 8, 1);
        this.propreler = new MyQuad(this.scene);
        this.rotor = new MyPrism(this.scene, 6, 1);
        this.bucket = new MyBucket(this.scene,8,1);
        this.water = new MyLake(this.scene, 8);
        

        // Water droplets management
        this.waterDroplets = []; 
        this.lastDropletTime = 0;
        this.droppingWater = false;
        this.dropDuration = 3000; 
        this.dropStartTime = 0;
        
        this.initTexture();
    }
    
    // Initialization Methods
    initTexture() {
        // TODO: Missing textures for the helicopter
        this.bodyMaterial = new CGFappearance(this.scene);
        this.bodyMaterial.setAmbient(1 , 1, 1, 1);
        this.bodyMaterial.setDiffuse(1 ,1,1,  1);

        this.cabinMaterial = new CGFappearance(this.scene);
        this.cabinMaterial.setAmbient(0.8,0.1,0.1, 1);
        this.cabinMaterial.setDiffuse(0.8 ,0.1, 0.1, 1);

        this.proprelerMaterial = new CGFappearance(this.scene);
        this.proprelerMaterial.setAmbient(0,0,0, 1);
        this.proprelerMaterial.setDiffuse(0,0,0, 1);

        // TODO: Find better texture for wwater drop sphere
        this.waterMaterial = new CGFappearance(this.scene);
        this.waterMaterial.loadTexture("textures/water.jpg");
        this.waterMaterial.setTextureWrap('REPEAT', 'REPEAT');
        this.waterMaterial.setEmission(0.8, 0.8, 0.8, 1);
    }

    updatePosition(t) {
        
        const delta_t = t - this.lastUpdateTime;
        this.lastUpdateTime = t;
        
        this.pos_x += this.velocity[0] * delta_t / 1000;
        this.pos_y += this.velocity[1] * delta_t / 1000;
        this.pos_z += this.velocity[2] * delta_t / 1000;

        this.updateWaterDroplets(delta_t);
        
        switch (this.state) {
            case "TAKING_OFF":
                if (this.pos_y >= this.cruiseAltitude) {
                    this.pos_y = this.cruiseAltitude;
                    this.velocity[1] = 0;
                    this.state = "FLIGHT";
                    this.bucketOn = true;
                    this.bucketDescending = true;
                }
                
                break;
            case "RETURNING_TO_BASE":
                const dirX = this.startPosX - this.pos_x;
                const dirZ = -(this.startPosZ - this.pos_z);

                let diff = this.angleBetweenVectorAndAngle(dirX, dirZ, this.rotation_y);
                
                // Plane not yet facing the target direction
                if (Math.abs(diff) >= 0.1) {
                    // Turn speed
                    const turnSpeed = 10;
                    let change = turnSpeed

                    if (Math.abs(diff) < turnSpeed)
                        change = Math.abs(diff);

                    diff < 0 ? this.turn(change) : this.turn(-change);
                    return;
                }

                // Plane not yet above helipad
                const distance = Math.hypot(dirX, dirZ);
                
                if (distance >= 0.5) {
                    this.velocity[0] = dirX / distance * this.returnSpeed;
                    this.velocity[2] = -dirZ / distance * this.returnSpeed;
                    this.inclineHeli(10);
                    return;
                } else {
                    this.pos_x = this.startPosX;
                    this.pos_z = this.startPosZ;

                    this.velocity = [0, 0, 0];
                    this.rotation_z = 0;
                }

                // Rotate to match initial position
                diff = this.angleBetweenVectorAndAngle(1, 0, this.rotation_y);

                if (Math.abs(diff) >= 0.1) {
                    // Turn speed
                    const turnSpeed = 10;
                    let change = turnSpeed

                    if (Math.abs(diff) < turnSpeed)
                        change = Math.abs(diff);

                    diff < 0 ? this.turn(change) : this.turn(-change);
                    return;
                }
                

                this.bucketDescending = false;
                if (this.bucketHeight == 0) {
                    this.bucketOn = false;
                } else {
                    return;
                }

                // Land
                this.landing();
                
                break;
            case "LANDING":
                if (this.pos_y <= this.startPosY) {
                    this.pos_y = this.startPosY;
                    this.velocity[1] = 0;
                    this.proprelerOn = false;
                    this.state = "INITIAL";
                }
                break;
            case "FILLING_WATER":
                const cableLength = 13.5;
                
                // Bucket has reached the lake
                if (this.pos_y - cableLength <= 0.2) {
                    this.pos_y = cableLength;
                    this.velocity[1] = 0;
                    this.state = "INITIAL";
                    this.isWaterBucketEmpty = false;
                }

                break;
            case "DROPPING_WATER":
                this.isWaterBucketEmpty = true;

            if (Date.now() - this.dropStartTime < this.dropDuration) {
                this.generateWaterDroplets();
            } else if (this.waterDroplets.length === 0) {
                this.state = "FLIGHT";
                this.scene.clearFire();
                this.droppingWater = false;
            }
            break;
        }

    }

    isOverObject(pos_x, pos_z, radius) {
        return this.pos_x >= (pos_x - radius) && this.pos_x <= (pos_x + radius) &&
            this.pos_z >= (pos_z - radius) && this.pos_z <= (pos_z + radius);
    }

    angleBetweenVectorAndAngle(vx, vy, angleDeg) {
        // Convert angle to radians
        let angleRad = angleDeg * (Math.PI / 180);

        // Build second vector from angle (unit length)
        let ux = Math.cos(angleRad);
        let uy = Math.sin(angleRad);

        // Now find angle between (vx, vy) and (ux, uy)
        let dot = vx * ux + vy * uy;
        let magV = Math.hypot(vx, vy);

        if (magV === 0) return 0;

        let cosTheta = dot / magV;
        cosTheta = Math.min(Math.max(cosTheta, -1), 1);

        let angleBetweenRad = Math.acos(cosTheta);
        let angleBetweenDeg = angleBetweenRad * (180 / Math.PI);

        // Cross product to determine sign
        let cross = vx * uy - vy * ux;
        if (cross < 0) {
            angleBetweenDeg = -angleBetweenDeg; // Turn right (negative)
        }

        return angleBetweenDeg;
    }

    turn(v) {
        // Change rotation angle (in degrees)
        this.rotation_y += v;

        // Avoid negative angles
        if (this.rotation_y < 0) this.rotation_y = 360 + this.rotation_y;

        // Avoid angles greater than 360
        if (this.rotation_y >= 360) this.rotation_y = this.rotation_y - 360;

        const rad = this.rotation_y * Math.PI / 180;

        // Update velocity direction while not changing its module
        const speed = Math.hypot(this.velocity[0], this.velocity[2]);
        this.velocity[0] = speed * Math.cos(rad);
        this.velocity[2] = speed * -Math.sin(rad);
    }

    accelarate(v) {
        const speed = Math.hypot(this.velocity[0], this.velocity[2]);
        
        const rad = this.rotation_y * Math.PI / 180;

        let newSpeed = speed + v;
        if (newSpeed < 0) {
            newSpeed = 0;
            this.rotation_z = 0;
        }

        this.velocity[0] = Math.cos(rad) * newSpeed;
        this.velocity[1] = 0;
        this.velocity[2] = -Math.sin(rad) * newSpeed;
    }

    resetPosition() {
        this.rotation_y = 0;
        this.velocity = [0,0,0];

        this.pos_x = this.startPosX;
        this.pos_y = this.startPosY;
        this.pos_z = this.startPosZ;
        this.rotation_z = 0;

        this.state = "INITIAL";

        this.proprelerOn = false;
        this.bucketOn = false;
        this.bucketHeight = 0;
        this.bucketDescending = false;
        this.isWaterBucketEmpty = true;

        this.waterDroplets = [];
        this.droppingWater = false;

        this.scene.resetFire();
    }

    takeOff() {
        this.velocity[1] = 30;
        this.state = "TAKING_OFF";

        this.proprelerOn = true;
    }

    landing() {
        this.bucketOn = false;
        this.velocity[1] = -5;
        this.state = "LANDING";
    }

    backToBase() {
        this.velocity = [0, 0, 0];
        this.state = "RETURNING_TO_BASE";
        this.rotation_z = 0;
    }
    
    fillWater() {
        this.state = "FILLING_WATER";
        this.velocity[1] = -30;
    }
    updateWaterDroplets(deltaTime) {
    
    this.waterDroplets = this.waterDroplets.filter(droplet => 
        droplet.update(deltaTime));
    }

    
    generateWaterDroplets() {
        const now = Date.now();
        
        if (now - this.lastDropletTime > 20 && this.droppingWater) {
            const cableLength = 13.5;
            const bucketHeight = 3;
            const dropY = this.pos_y - cableLength - bucketHeight;
            
            
            const numDroplets = 8 + Math.floor(Math.random() * 7); 
            
            for (let i = 0; i < numDroplets; i++) {
                
                const offsetX = (Math.random() - 0.5) * 0.3; 
                const offsetZ = (Math.random() - 0.5) * 0.3; 
                
                this.waterDroplets.push(
                    new MyWaterDropelet(
                        this.scene, 
                        this.pos_x + offsetX, 
                        dropY,
                        this.pos_z + offsetZ
                    )
                );
            }
            
            this.lastDropletTime = now;
        }
    }

    dropWater() {
        this.state = "DROPPING_WATER";
        this.droppingWater = true;
        this.dropStartTime = Date.now();
        this.waterDroplets = [];
    }

    inclineHeli(degrees){
        const radians = degrees * (Math.PI / 180);
        this.rotation_z = radians;
    }

    display() {
        // Advance propreler angle
        if (this.proprelerOn) { 
            this.proprelerAng += 0.1;
            if (this.proprelerAng >= 360) {
                this.proprelerAng = 0;
            }
        }
        
        if (this.bucketDescending) { 
            this.bucketHeight += 0.04;
            if (this.bucketHeight >= 4) {
                this.bucketHeight = 4;
            }
        } else {
            this.bucketHeight -= 0.04;
            if (this.bucketHeight <= 0) {
                this.bucketHeight = 0;
            }
        }
       
        this.waterMaterial.apply();
        this.waterDroplets.forEach(droplet => droplet.display());

        this.scene.pushMatrix();
        
        this.scene.translate(this.pos_x, this.pos_y, this.pos_z);
        this.scene.scale(3,3,3);
        
        this.scene.rotate((this.rotation_y - 180) * (Math.PI/180), 0, 1, 0);
        this.scene.rotate(this.rotation_z, 0, 0, 1);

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

    if (this.bucketOn) {
        //Bucket display
        this.scene.pushMatrix();
            this.scene.translate(0, -1.5 - this.bucketHeight, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.scene.scale(0.5,0.5,1);
            this.bucket.display();
        this.scene.popMatrix();

        this.proprelerMaterial.apply();

        this.scene.pushMatrix();
            this.scene.scale(1,1,0.05);
            this.scene.translate(0, -0.5 - this.bucketHeight, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.propreler.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
            this.scene.rotate(Math.PI/2, 0, 1, 0);
            this.scene.scale(1,1,0.05);
            this.scene.translate(0, -0.5 - this.bucketHeight, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.propreler.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
           
            this.scene.translate(0, -0.5 - this.bucketHeight, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.scene.scale(0.02,0.02,this.bucketHeight);
            this.bodyMaterial.apply();
            this.MyCylinder.display();
        this.scene.popMatrix();
    }

    

    
    if(!this.isWaterBucketEmpty) {
            
        this.scene.pushMatrix();
            this.scene.translate(0, -0.5 - this.bucketHeight - 0.1, 0);
            this.scene.rotate(-Math.PI/2, 1, 0, 0);
            this.scene.scale(0.5,0.5,1);
            this.water.display();
        this.scene.popMatrix();
    }
        // Top of the helicopter
        this.scene.pushMatrix();
            this.scene.scale(2,1,1);
            this.scene.translate(-0.5, 0.5, 0);
            this.cabinMaterial.apply();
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

        // Rotate propreler
        this.scene.rotate(this.proprelerAng, 0, 1, 0);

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
            this.scene.scale(0.05, 0.05, 0.2);
            this.bodyMaterial.apply();
            this.MyCylinder.display();
        this.scene.popMatrix();

        // Back Propeller
        this.scene.pushMatrix();

            this.scene.translate(2.7, 0, 0.3); 
            this.proprelerMaterial.apply();

            this.scene.pushMatrix();
                this.scene.rotate(this.proprelerAng + Math.PI/2, 0, 0, 1);
                this.scene.scale(0.5, 0.1, 1);
                this.propreler.display();
            this.scene.popMatrix();

            this.scene.pushMatrix();
                this.scene.rotate(this.proprelerAng, 0, 0, 1);
                this.scene.scale(0.5, 0.1, 1);
                this.propreler.display();
            this.scene.popMatrix();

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