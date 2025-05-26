import {CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFshader} from "../lib/CGF.js";
import {MyPlane} from "./MyPlane.js";
import {MyPanorama} from "./MyPanorama.js";
import {MyBuilding} from "./MyBuilding.js";
import {MyForest} from "./MyForest.js";
import {MyHeli} from "./MyHeli.js";
import {MyFire} from "./MyFire.js";
import {MyLake} from "./MyLake.js";
import {MyDirt} from "./MyDirt.js";
import { MySmoke } from "./MySmoke.js";
import {MyBurnedPatch} from "./MyBurnedPatch.js";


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
    this.setUpdatePeriod(50);

    // Textures
    this.panoramaTexture = new CGFtexture(this, "textures/panorama.jpg");
    this.heliportUpTexture = new CGFtexture(this, "textures/heliportUp.jpeg");
    this.heliportDownTexture = new CGFtexture(this, "textures/heliportDown.png");
    this.brunedGroundTexture = new CGFtexture(this, "textures/burned.jpg");

    // Shaders Initialization
    this.FIRE_SHADER = 0;
    this.HELIPORT_SHADER = 1;
    this.BEACON_SHADER = 2;

    this.shaders = [
      new CGFshader(this.gl, "shaders/fire.vert", "shaders/fire.frag"),
      new CGFshader(this.gl, "shaders/heliport.vert", "shaders/heliport.frag"),
    ];

    // Shaders Parameters
    this.shaders[this.FIRE_SHADER].setUniformsValues({  timeFactor: 0 });
    this.shaders[this.HELIPORT_SHADER].setUniformsValues({  timeFactor: 0, uSampler: 0, uSampler2: 1 });

    

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);
    this.panorama = new MyPanorama(this, this.panoramaTexture);
    // Building parameters: total width, nFloors, nWindows, windowText, color
    this.building = new MyBuilding(this, 60, 4, 2, "textures/window.jpg", [0.8,0,0,0]);
    // Forest parameters: n_linhas, n_col
    this.forest = new MyForest(this, 2, 5);
    this.myFire = new MyFire(this, 15);
    this.firePos = [30, 0, 30];
    this.isFireBurning = true;
    this.myLake = new MyLake(this, 40);
    this.dirt = new MyDirt(this, 40);
    this.lakePos = [-50, 0.2, 50];
    this.lakeRadius = 30;
    this.up = false
    this.down = false;
    this.time = 0;


    this.mySmoke = new MySmoke(this);
    this.burnedPatch = new MyBurnedPatch(this);
    


    this.myHeli = new MyHeli(this, -40, this.building.floor_height * this.building.nFloors + 2.4, -20, 0, [0,0,0]);
    
    // Objects/Variables connected to MyInterface
    this.speedFactor = 1;
  }

  initLights() {
    this.lights[0].setPosition(200, 200, 200, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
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

  initCameras() {
    this.camera = new CGFcamera(
      0.8,
      0.1,
      1000,
      vec3.fromValues(-98, 70, 160),
      vec3.fromValues(-14, 1, 3)
    );
  }

  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    // Check for key codes e.g. in https://keycode.info/
    if (this.gui.isKeyPressed("KeyW")) {
      text += " W ";
      keysPressed = true;
      
      if (this.myHeli.state == "FLIGHT"){
        this.myHeli.inclineHeli(10);
        this.myHeli.accelarate(3 * this.speedFactor);
      }
    }

    if (this.gui.isKeyPressed("KeyS")) {
      text += " S ";
      keysPressed = true;

      if (this.myHeli.state == "FLIGHT"){
        this.myHeli.inclineHeli(-10);
        this.myHeli.accelarate(-3 * this.speedFactor);
      }
    }

    if (this.gui.isKeyPressed("KeyA")) {
      text += " A ";
      keysPressed = true;

      if (this.myHeli.state == "FLIGHT")
        this.myHeli.turn(5 * this.speedFactor);
    }

    if (this.gui.isKeyPressed("KeyD")) {
      text += " D ";
      keysPressed = true;
      
      if (this.myHeli.state == "FLIGHT")
        this.myHeli.turn(-5 * this.speedFactor);
    }

    if (this.gui.isKeyPressed("KeyR")) {
      text += " R ";
      keysPressed = true;

      this.myHeli.resetPosition();
      this.building.heliInManoeuvre = false;
    }

    if (this.gui.isKeyPressed("KeyP")) {
      text += " P ";
      keysPressed = true;
      
      if (this.myHeli.state == "INITIAL")
        this.building.heliInManoeuvre = true;
        this.myHeli.takeOff();
    }

    if (this.gui.isKeyPressed("KeyL")) {
      text += " L ";
      keysPressed = true;

      if (this.myHeli.isWaterBucketEmpty && !this.myHeli.isOverObject(this.lakePos[0], this.lakePos[2], this.lakeRadius)) {
        this.myHeli.backToBase();
      }
      
      const heliSpeed = Math.hypot(this.myHeli.velocity[0], this.myHeli.velocity[2]);

      if (this.myHeli.isWaterBucketEmpty && this.myHeli.isOverObject(this.lakePos[0], this.lakePos[2], this.lakeRadius) && heliSpeed === 0) {
        this.myHeli.fillWater();
      }
    }

    if (this.gui.isKeyPressed("KeyO")) {
      text += " O ";
      keysPressed = true;

      const heliSpeed = Math.hypot(this.myHeli.velocity[0], this.myHeli.velocity[2]);

      if (!this.myHeli.isWaterBucketEmpty && heliSpeed === 0 && this.myHeli.isOverObject(this.firePos[0] + 15/2, this.firePos[2] + 15/2, 10))
        this.myHeli.dropWater();
    }

    if (keysPressed)
      console.log(text);
  }

  update(t) {

    this.time = t / 1000;

    // Get user input
    this.checkKeys();

    // Update helicopter position
    this.myHeli.updatePosition(t);

    this.mySmoke.update(t);

    // Update Shader time factor
    this.shaders[this.FIRE_SHADER].setUniformsValues({ timeFactor: t / 100 % 100 });
    this.shaders[this.HELIPORT_SHADER].setUniformsValues({ timeFactor: t / 400 % 100 });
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
    this.mySmoke.stopGenerating = true;
  }

  resetFire() {
    this.isFireBurning = true;
    this.mySmoke.stopGenerating = false; 
    this.mySmoke.initParticles();
  }
  
  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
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

    
    if(this.myHeli.state === "FLIGHT" || this.myHeli.state === "INITIAL") {
      this.building.heliInManoeuvre = false;
      this.setActiveShaderSimple(this.defaultShader);
      this.up = false;
      this.down = false;
    }

    if(this.myHeli.state === "LANDING") {
      this.building.heliInManoeuvre = true;
      this.down = true;
    }
  if(this.myHeli.state === "TAKING_OFF" &&  this.myHeli.isWaterBucketEmpty) {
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
    this.myHeli.display();

    // Draw Fire
    if (this.isFireBurning) {
      this.setActiveShader(this.shaders[this.FIRE_SHADER]);
      
      this.pushMatrix();

        this.translate(this.firePos[0], this.firePos[1], this.firePos[2]);
        this.myFire.display();
      
      this.popMatrix();
      this.setActiveShader(this.defaultShader);
    }
    // Draw Dirt
    this.pushMatrix();
    
      this.translate(this.lakePos[0], 0.1, this.lakePos[2]);
      this.scale(this.lakeRadius + 2, this.lakeRadius + 2, this.lakeRadius + 2);
      this.rotate(-Math.PI/2, 1, 0, 0);
      this.dirt.display();
    
    this.popMatrix();

    // Draw Lake
    this.pushMatrix();
    
      this.translate(this.lakePos[0], this.lakePos[1], this.lakePos[2]);
      this.scale(this.lakeRadius, this.lakeRadius, this.lakeRadius);
      this.rotate(-Math.PI/2, 1, 0, 0);
      this.myLake.display();
    
    this.popMatrix();

    this.pushMatrix();
    
      this.translate(this.firePos[0] + 7.5, 0, this.firePos[2] + 7.5);
      this.mySmoke.display();
    
    this.popMatrix();

    if(!this.isFireBurning) {
      this.pushMatrix();
    
      
      this.translate(this.firePos[0] + 7.5, 0.1, this.firePos[2] + 7.5);
      this.scale(25, 25, 25);
      this.rotate(-Math.PI/2, 1, 0, 0);
      this.burnedPatch.display();
    
    this.popMatrix();
      
    }
    

    

  }
}
