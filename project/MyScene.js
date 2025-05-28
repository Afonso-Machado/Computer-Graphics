import {
  CGFscene,
  CGFcamera,
  CGFaxis,
  CGFtexture,
  CGFshader, CGFappearance
} from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyBuilding } from "./MyBuilding.js";
import { MyForest } from "./MyForest.js";
import { MyHeli } from "./MyHeli.js";
import { MyFire } from "./MyFire.js";
import { MyLake } from "./MyLake.js";
import { MyDirt } from "./MyDirt.js";
import { MySmoke } from "./MySmoke.js";
import { MyBurnedPatch } from "./MyBurnedPatch.js";
import { MyQuad } from "./MyQuad.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }

  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    //Background color
    this.gl.clearColor(0, 0, 0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    // Animation
    this.time = 0;
    this.setUpdatePeriod(50);

    // Textures
    this.woodTexture = new CGFtexture(this, "textures/wood.jpg");
    this.leavesTexture = new CGFtexture(this, "textures/leaves.jpg");
    this.burnedWoodTexture = new CGFtexture(this, "textures/burned_wood.jpg");
    this.burnedLeavesTexture = new CGFtexture(this, "textures/burned_leaves.jpg");
    this.waterTexture = new CGFtexture(this, "textures/water.jpg");
    this.panoramaTexture = new CGFtexture(this, "textures/panorama.jpg");
    this.heliportUpTexture = new CGFtexture(this, "textures/heliportUp.jpeg");
    this.heliportDownTexture = new CGFtexture(
      this,
      "textures/heliportDown.png"
    );
    

    // Shaders Initialization
    this.FIRE_SHADER = 0;
    this.HELIPORT_SHADER = 1;
    this.WATER_SHADER = 2;

    this.shaders = [
      new CGFshader(this.gl, "shaders/fire.vert", "shaders/fire.frag"),
      new CGFshader(this.gl, "shaders/heliport.vert", "shaders/heliport.frag"),
      new CGFshader(this.gl, "shaders/water.vert", "shaders/water.frag"),
    ];

    // Shaders Parameters
    this.shaders[this.FIRE_SHADER].setUniformsValues({ timeFactor: 0 });
    this.shaders[this.HELIPORT_SHADER].setUniformsValues({
      timeFactor: 0,
      uSampler: 0,
      uSampler2: 1,
    });
    this.shaders[this.WATER_SHADER].setUniformsValues({
      timeFactor: 0,
      uSampler2: 1,
    });

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);

    // Landscape Related
    this.plane = new MyPlane(this, 64);
    this.panorama = new MyPanorama(this, this.panoramaTexture);
    this.building = new MyBuilding(
      this,
      60, // Total Width
      4, // Number of Floors
      2, // Number of Windows per Floor
      "textures/window.jpg", // Window Texture
      [0.8, 0, 0, 0] // Building Color (RGBA)
    );
    this.forest = new MyForest(this, 2, 5);

    // Fire Related
    this.fire = new MyFire(this, 15);
    this.firePos = [30, 0, 30];
    this.isFireBurning = true;
    this.smoke = new MySmoke(this);
    this.burnedPatch = new MyBurnedPatch(this);

    // Lake Related
    this.myLake = new MyLake(this, 40);
    this.lakePos = [-50, 0.2, 50];
    this.lakeRadius = 30;
    this.dirt = new MyDirt(this, 40);

    // Heliport Related
    this.heli = new MyHeli(
      this,
      -40, // X Position
      this.building.floor_height * this.building.nFloors + 2.4, // Y Position
      -20, // Z Position
      0, // Initial Angle
      [0, 0, 0] // Initial Velocity
    );
    this.up = false;
    this.down = false;

    // Objects/Variables connected to MyInterface
    this.speedFactor = 1;
  }

  initCameras() {
    this.camera = new CGFcamera(
      0.8,
      0.1,
      1000,
      vec3.fromValues(-98, 70, 160),
      vec3.fromValues(-14, 1, 3)
    );
  }

  initLights() {
    this.lights[0].setPosition(200, 200, 200, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }

  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    // Check for key codes e.g. in https://keycode.info/
    if (this.gui.isKeyPressed("KeyW")) {
      text += " W ";
      keysPressed = true;

      // Helicopter can only move if it is in flight
      if (this.heli.state == "FLIGHT") {
        this.heli.inclineHeli(10);
        this.heli.accelarate(3 * this.speedFactor);
      }
    }

    if (this.gui.isKeyPressed("KeyS")) {
      text += " S ";
      keysPressed = true;

      // Helicopter can only move if it is in flight
      if (this.heli.state == "FLIGHT") {
        this.heli.inclineHeli(-10);
        this.heli.accelarate(-3 * this.speedFactor);
      }
    }

    if (this.gui.isKeyPressed("KeyA")) {
      text += " A ";
      keysPressed = true;

      // Helicopter can only move if it is in flight
      if (this.heli.state == "FLIGHT") this.heli.turn(5 * this.speedFactor);
    }

    if (this.gui.isKeyPressed("KeyD")) {
      text += " D ";
      keysPressed = true;

      // Helicopter can only move if it is in flight
      if (this.heli.state == "FLIGHT") this.heli.turn(-5 * this.speedFactor);
    }

    if (this.gui.isKeyPressed("KeyR")) {
      text += " R ";
      keysPressed = true;

      // Reset helicopter position
      this.heli.resetPosition();
      this.building.heliInManoeuver = false;
    }

    if (this.gui.isKeyPressed("KeyP")) {
      text += " P ";
      keysPressed = true;

      // Helicopter can only take off if it is on the heliport/after refilling water bucket
      if (this.heli.state == "INITIAL") this.building.heliInManoeuver = true;
      this.heli.takeOff();
    }

    if (this.gui.isKeyPressed("KeyL")) {
      text += " L ";
      keysPressed = true;

      // Helicopter can only land if it's bucket is empty and it is not over the lake
      if (
        this.heli.isWaterBucketEmpty &&
        !this.heli.isOverObject(
          this.lakePos[0], // X Position of Lake
          this.lakePos[2], // Z Position of Lake
          this.lakeRadius // Radius of Lake
        )
      ) {
        this.heli.backToBase();
      }

      const heliSpeed = Math.hypot(
        this.heli.velocity[0],
        this.heli.velocity[2]
      );

      // Helicopter can only refill water bucket if it is over the lake and stopped
      if (
        this.heli.isWaterBucketEmpty &&
        this.heli.isOverObject(
          this.lakePos[0],
          this.lakePos[2],
          this.lakeRadius
        ) &&
        heliSpeed === 0
      ) {
        this.heli.fillWater();
      }
    }

    if (this.gui.isKeyPressed("KeyO")) {
      text += " O ";
      keysPressed = true;

      const heliSpeed = Math.hypot(
        this.heli.velocity[0],
        this.heli.velocity[2]
      );

      // Helicopter can only drop water if it is over the fire, stopped and has water in the bucket
      if (
        !this.heli.isWaterBucketEmpty &&
        heliSpeed === 0 &&
        this.heli.isOverObject(
          this.firePos[0] + 15 / 2, // X Position of Fire
          this.firePos[2] + 15 / 2, // Z Position of Fire
          10 // Radius of Fire
        )
      )
        this.heli.dropWater();
    }

    if (keysPressed) console.log(text);
  }

  update(t) {
    this.time = t / 1000;

    // Get user input
    this.checkKeys();

    // Update helicopter position
    this.heli.updatePosition(t);

    // Update smoke particles
    this.smoke.update(t);

    // Update Shader time factor
    this.shaders[this.FIRE_SHADER].setUniformsValues({
      timeFactor: (t / 100) % 100,
    });
    this.shaders[this.HELIPORT_SHADER].setUniformsValues({
      timeFactor: (t / 400) % 100,
    });
    this.shaders[this.WATER_SHADER].setUniformsValues({
      timeFactor: (t / 100) % 100,
    });
  }

  setDefaultAppearance() {
    this.setAmbient(1.0, 1.0, 1.0, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setEmission(0.0, 0.0, 0.0, 1.0);
    this.setShininess(10.0);
  }

  clearFire() {
    this.isFireBurning = false;
    this.smoke.stopGenerating = true;
  }

  resetFire() {
    this.isFireBurning = true;
    this.smoke.stopGenerating = false;
    this.smoke.initParticles();
  }

  //review this function
  billboard() {
    // Makes the current matrix transform face the camera
    const cameraPos = this.camera.position;
    const modelViewMatrix = this.activeMatrix;

    // Extract the translation part of the matrix
    const position = vec3.fromValues(
      modelViewMatrix[12],
      modelViewMatrix[13],
      modelViewMatrix[14]
    );

    // Calculate the direction from object to camera
    const lookDir = vec3.create();
    vec3.subtract(lookDir, cameraPos, position);
    vec3.normalize(lookDir, lookDir);

    // Calculate the right vector (cross product of up and look direction)
    const up = vec3.fromValues(0, 1, 0);
    const right = vec3.create();
    vec3.cross(right, up, lookDir);
    vec3.normalize(right, right);

    // Recalculate up vector to ensure orthogonality
    const newUp = vec3.create();
    vec3.cross(newUp, lookDir, right);
    vec3.normalize(newUp, newUp);

    // Set rotation part of the matrix
    modelViewMatrix[0] = right[0];
    modelViewMatrix[1] = right[1];
    modelViewMatrix[2] = right[2];

    modelViewMatrix[4] = newUp[0];
    modelViewMatrix[5] = newUp[1];
    modelViewMatrix[6] = newUp[2];

    modelViewMatrix[8] = lookDir[0];
    modelViewMatrix[9] = lookDir[1];
    modelViewMatrix[10] = lookDir[2];
  }

  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer every time we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    this.lights[0].update();

    this.setDefaultAppearance();

    // Draw axis
    this.axis.display();

    // Draw Skysphere
    this.plane.display();
    this.panorama.display();

    // Draw Building
    this.pushMatrix();

    this.translate(-40, 0, -20);

    // Change building state based on helicopter state
    if (this.heli.state === "FLIGHT" || this.heli.state === "INITIAL") {
      this.building.heliInManoeuver = false;
      this.up = false;
      this.down = false;
    }

    if (this.heli.state === "LANDING") {
      this.building.heliInManoeuver = true;
      this.down = true;
    }

    if (this.heli.state === "TAKING_OFF" && this.heli.isWaterBucketEmpty) {
      this.up = true;
    }

    this.building.display();

    this.popMatrix();

    // Draw Forest
    this.pushMatrix();

    this.translate(30, 0, 30);
    this.forest.display();

    this.popMatrix();

    // Draw Helicopter
    this.heli.display();

    // Draw Fire or Burned Patch
    if (this.isFireBurning) {
      this.setActiveShader(this.shaders[this.FIRE_SHADER]);
      this.pushMatrix();

      this.translate(this.firePos[0], this.firePos[1], this.firePos[2]);
      this.fire.display();

      this.popMatrix();
      this.setActiveShader(this.defaultShader);
    } else {
      this.pushMatrix();

      this.translate(this.firePos[0] + 7.5, 0.1, this.firePos[2] + 7.5);
      this.scale(25, 25, 25);
      this.burnedPatch.display();

      this.popMatrix();
    }

    // Draw Dirt
    this.pushMatrix();

    this.translate(this.lakePos[0], 0.1, this.lakePos[2]);
    this.scale(this.lakeRadius + 2, this.lakeRadius + 2, this.lakeRadius + 2);
    this.dirt.display();

    this.popMatrix();

    // Draw Lake
    this.pushMatrix();

    this.translate(this.lakePos[0], this.lakePos[1], this.lakePos[2]);
    this.scale(this.lakeRadius, this.lakeRadius, this.lakeRadius);
    this.waterTexture.bind(1);
    this.setActiveShader(this.shaders[this.WATER_SHADER]);
    this.myLake.display();
    this.setActiveShader(this.defaultShader);
    this.popMatrix();

    // Draw Smoke
    this.pushMatrix();

    this.translate(this.firePos[0] + 7.5, 0, this.firePos[2] + 7.5);
    this.smoke.display();

    this.popMatrix();

    // Exemplo do problema com texturas
    this.pushMatrix();
      
      this.object = new MyQuad(this);
      this.translate(0, 15, 0);
      this.scale(5, 5, 5);
      
      this.waterMaterial = new CGFappearance(this);
      this.waterMaterial.setTexture(this.waterTexture);
      this.waterMaterial.setTextureWrap("REPEAT", "REPEAT");
      
      // Set emission resolve
      //this.waterMaterial.setEmission(0.8, 0.8, 0.8, 1);
      
      this.waterMaterial.apply();
    
      // Rotate muda comportamento da textura
      this.rotate(Math.PI, 1, 0, 0);

      this.object.display();
    this.popMatrix();
  }
}
