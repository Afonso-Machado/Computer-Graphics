#ifdef GL_ES
precision highp float;
#endif

varying vec4 posAfterTransform;

void main() {
    if (posAfterTransform.y > 0.5)
		gl_FragColor =  vec4(0.5,0.5,0.9, 1.0);
    else 
        gl_FragColor =  vec4(1,1,0, 1.0);
}
