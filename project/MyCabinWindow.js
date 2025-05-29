import { CGFobject } from "../lib/CGF.js";

/**
 * MyCabinWindow
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCabinWindow extends CGFobject {
  constructor(scene) {
    super(scene);
    this.initBuffers();
  }

  initBuffers() {
    this.vertices = [
      // Side Panel 1
      -0.3, 0.6, 1, //0
      -0.2, 0.9, 1, //1
      0, 0.6, 1, //2
      0, 0.9, 1, //3
      
      // Front Panel
      -0.3, 0.6, 1, //4
      -0.2, 0.9, 1, //5
      -0.3, 0.6, 0, //6
      -0.2, 0.9, 0, //7
    
      // Side Panel 2
      -0.3, 0.6, 0, //8
      -0.2, 0.9, 0, //9
      0, 0.6, 0, //10
      0, 0.9, 0 //11
    ];

    this.indices = [0, 2, 1, 2, 3, 1, 4, 5, 7, 7, 6, 4, 8, 9, 11, 11, 10, 8];
    
    this.normals = [
        // Side Panel 1
        0, 0, 1, 
        0, 0, 1, 
        0, 0, 1, 
        0, 0, 1,
        // Front Panel
        -0.9487, 0.3162, 0,
        -0.9487, 0.3162, 0,
        -0.9487, 0.3162, 0,
        -0.9487, 0.3162, 0,
        // Side Panel 2
        0, 0, -1,
        0, 0, -1,
        0, 0, -1,
        0, 0, -1
    ];
    
    this.primitiveType = this.scene.gl.TRIANGLES;

    this.initGLBuffers();
  }
  
}
