import {CGFobject} from '../lib/CGF.js';
/**
* MyShpere
* @constructor
*/
export class MySphere extends CGFobject {
    constructor(scene, slices = 20, stacks = 20) {
        super(scene);
        this.slices = slices; // Number of slices (longitude divisions)
        this.stacks = stacks; // Number of stacks (latitude divisions)
        this.initBuffers();
    }

    initBuffers() {
        // Generate vertices, normals, and texCoords
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];
    
        // Generating indices
        this.indices = [];

        var sliceAng = 0;
        const SliceAngInc = 2*Math.PI / this.slices;
        var stackAng = 0;
        const StackAngInc = Math.PI / this.slices;
        
        for (var j = 0; j < this.stacks; j++) {
            for (var i = 0; i < this.slices; i++){
                const sliceSen = Math.sin(sliceAng);
                const sliceCos = Math.cos(sliceAng);
                const stackSen = Math.sin(stackAng);
                const stackCos = Math.cos(stackAng);
                            
                this.vertices.push(sliceSen * stackCos, stackSen, sliceCos * stackCos);
                
                //this.normals.push(firstCos, firstSen, j);

                sliceAng += SliceAngInc;
            }
            stackAng += StackAngInc;
        }

        this.primitiveType = this.scene.gl.TRIANGLE_STRIP;
        this.initGLBuffers();
    }

    display() {
        // Apply matrix transformations
        this.scene.pushMatrix();

        this.scene.scale(40,40,40);
        // Use default display
        super.display();

        this.scene.popMatrix();
    }

    setLineMode() 
	{ 
		this.primitiveType=this.scene.gl.LINES;
	};

    setFillMode() { 
		this.primitiveType=this.scene.gl.TRIANGLE_STRIP;
	}
}


