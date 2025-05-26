import { CGFobject } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MyBurnedPatch
 * @constructor
 * @param scene - Reference to MyWaterDropelet object
 */
export class MyWaterDropelet extends CGFobject {
    constructor(scene, x, y, z) {
        super(scene);
        this.scene = scene;
        
        // Geometry
        this.droplet = new MySphere(this.scene, 15, 15);
        
        // Position
        this.x = x;
        this.y = y;
        this.z = z;
        
        // Physics properties
        this.velocityY = -0.2 - Math.random() * 0.3; 
        this.velocityX = (Math.random() - 0.5) * 0.2; 
        this.velocityZ = (Math.random() - 0.5) * 0.2;
        this.gravity = 0.05; 
        
        // Visual properties
        this.size = 0.1 + Math.random() * 0.25; 
        this.stretchFactor = 2.0 + Math.random() * 3.5;
    
        this.active = true;
        
        // Lifetime
        this.lifetime = 3000 + Math.random() * 2000;
        this.creationTime = Date.now();
    }
    
    update(t) {
        if (!this.active) return false;
               
        this.velocityY -= this.gravity;
        
        this.y += this.velocityY * t / 100;
        this.x += this.velocityX * t / 100;
        this.z += this.velocityZ * t / 100;
        
        
        const speed = Math.sqrt(this.velocityY * this.velocityY + 
                               this.velocityX * this.velocityX + 
                               this.velocityZ * this.velocityZ);
        this.stretchFactor = 1.0 + speed * 0.3;
        
        
        const elapsedTime = Date.now() - this.creationTime;
        if (this.y < 0 || elapsedTime > this.lifetime) {
            this.active = false;
            return false;
        }
        
        
        return true;
    }
    
    display() {
        if (!this.active) return;
        
        this.scene.pushMatrix();
        
        this.scene.translate(this.x, this.y, this.z);
        this.scene.scale(this.size, this.size, this.size);
        this.droplet.display();
          
        this.scene.popMatrix();
    }
}