attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform float timeFactor;
uniform float randomOffset;

varying vec2 vTextureCoord;

void main() {
    // Simple wave animation
    float offset_y = sin(aVertexPosition.x * 10.0 + timeFactor + randomOffset * 4.0) * 0.05;
    float offset_x = sin(aVertexPosition.y * 10.0 + timeFactor + randomOffset * 4.0) * 0.05; 
    vec3 animatedPosition = aVertexPosition + vec3(offset_x, offset_y, 0.0);
    
    if (aVertexPosition.y > 0.1) {
        gl_Position = uPMatrix * uMVMatrix * vec4(animatedPosition, 1.0);
    } else {
        gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
    }
    
    
    vTextureCoord = aTextureCoord;
}