#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler;
uniform sampler2D uSampler2;
uniform float timeFactor;    // Time uniform to control the transition


void main() {
    float mixFactor = 0.5 + 0.5 * sin(timeFactor);
    
    vec4 texture1Color = texture2D(uSampler, vTextureCoord);
    vec4 texture2Color = texture2D(uSampler2, vTextureCoord);
    
    gl_FragColor = mix(texture1Color, texture2Color, mixFactor) * vec4(0.4, 0.4, 0.4, 1);
}