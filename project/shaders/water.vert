attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform float timeFactor;

varying vec2 vTextureCoord;

void main() {

    vec2 texMovement = vec2(1.0, 1.0) * timeFactor * 0.01;
    
    vTextureCoord = aTextureCoord + texMovement;

    vec3 newVertexPosition = aVertexPosition;
  
	gl_Position = uPMatrix * uMVMatrix * vec4(newVertexPosition, 1.0);

}

