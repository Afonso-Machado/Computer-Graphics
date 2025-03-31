attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform sampler2D uSampler3;

uniform float timeFactor;

uniform float normScale;



varying vec2 vTextureCoord;

void main() {
    vec3 offset2=vec3(0.0,0.0,0.0);
    
    vec2 texMovement = vec2(1.0, 1.0) * timeFactor * 0.01;
    
    vTextureCoord = fract(aTextureCoord + texMovement);

	float offset= texture2D(uSampler3, vTextureCoord).r;

    vec3 newVertexPosition = aVertexPosition;

    newVertexPosition.z +=  (1.0 - offset)*0.1;

  
	gl_Position = uPMatrix * uMVMatrix * vec4(newVertexPosition + offset2, 1.0);
}

