attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;
uniform float timeFactor;

varying vec4 posAfterTransform;
uniform float normScale;

void main() {
	float offset = normScale*0.1*sin(timeFactor);

    vec3 newVertexPosition = aVertexPosition;
    newVertexPosition.x += offset;

	gl_Position = uPMatrix * uMVMatrix * vec4(newVertexPosition, 1.0);

    posAfterTransform = gl_Position;
}
