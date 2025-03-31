#ifdef GL_ES
precision highp float;
#endif

varying vec2 vTextureCoord;

uniform sampler2D uSampler2;
uniform sampler2D uSampler3;


void main() {
	
	vec4 color = texture2D(uSampler2, vTextureCoord);
	vec4 filter = texture2D(uSampler3, vTextureCoord);

	color.r = color.r - (1.0 - filter.r)*0.15;
	color.g = color.g - (1.0 - filter.g)*0.15;
	color.b = color.b - (1.0 - filter.b)*0.15;



	
	gl_FragColor = color;
}