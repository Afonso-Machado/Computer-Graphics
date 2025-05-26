import { CGFobject, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { MyQuad } from "./MyQuad.js";
/**
 * MySmoke - Creates a smoke particle system
 */
export class MySmoke extends CGFobject {
  constructor(scene) {
    super(scene);
    this.scene = scene;
    this.numParticles = 100;
    this.fireSize = 10;
    this.stopGenerating = false;

    // Texture for smoke particles
    this.smokeTexture = new CGFtexture(scene, "textures/smoke.png");
    
    // Material for smoke particles
    this.smokeMaterial = new CGFappearance(scene);
    this.smokeMaterial.setAmbient(0.8, 0.8, 0.8, 1.0);
    this.smokeMaterial.setTexture(this.smokeTexture);
    this.smokeMaterial.setTextureWrap('REPEAT', 'REPEAT');
    this.MyQuad = new MyQuad(scene);

    // Create particles
    this.particles = [];
    this.initParticles();
  }

  initParticles() {
    for (let i = 0; i < this.numParticles; i++) {
      this.particles.push({
        x: this.getRandomOffset(),
        y: Math.random() * 2, 
        z: this.getRandomOffset(),
        size: Math.random() * 2 + 1.5, 
        speed: Math.random() * 0.2 + 0.02, 
        rotation: Math.random() * 360, 
        rotSpeed: (Math.random() - 0.5) * 0.5, 
        lifetime: Math.random() * 100 
      });
    }
  }

  getRandomOffset() {
    
    return (Math.random() - 0.5) * this.fireSize * 0.8;
  }

  update(t) {
    for (let i = 0; i < this.particles.length; i++) {
      let p = this.particles[i];
      
      
      p.y += p.speed;
      
      
      p.x += (Math.sin(t/1000 + i) * 0.01);
      p.z += (Math.cos(t/1000 + i * 0.7) * 0.01);
      
      
      p.rotation += p.rotSpeed;
      
      
      p.lifetime += 1;
      
          
      if (p.y > 50) {
        if (this.stopGenerating) p.size = 0;
        else{
        p.x = this.getRandomOffset();
        p.y = this.getRandomOffset() * 2;
        p.z = this.getRandomOffset();
        p.size = Math.random() * 2 + 1.5;
        p.lifetime = 0;
        }
      }
    }
  }

  display() {
    this.smokeMaterial.apply();
    
    for (let p of this.particles) {
      this.scene.pushMatrix();
      
      
      this.scene.translate(p.x, p.y, p.z);
      
      
      this.scene.billboard();
      
      
      this.scene.rotate(p.rotation * Math.PI/180, 0, 0, 1);
      
      
      this.scene.scale(p.size, p.size, p.size);
      
      
      this.MyQuad.display();
      
      this.scene.popMatrix();
    }
    
  }

 
}