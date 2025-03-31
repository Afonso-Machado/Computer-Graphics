#ifdef GL_ES
precision highp float;
#endif

varying vec4 posAfterTransform;

void main() {
    vec4 newColor;
    vec4 grayScale = vec4(0.0,0.0,0.0,1);

    if (posAfterTransform.y > 0.5) {
        newColor = vec4(0.5,0.5,0.9,1);
        grayScale.r = newColor.r * 0.299 + newColor.g *0.587 + newColor.b * 0.114;
	    grayScale.g = newColor.r * 0.299 + newColor.g *0.587 + newColor.b * 0.114;
	    grayScale.b = newColor.r * 0.299 + newColor.g *0.587 + newColor.b * 0.114;
        
    }
    else {
        newColor = vec4(1,1,0.0,1);
        grayScale.r = newColor.r * 0.299 + newColor.g *0.587 + newColor.b * 0.114;
	    grayScale.g = newColor.r * 0.299 + newColor.g *0.587 + newColor.b * 0.114;
	    grayScale.b = newColor.r * 0.299 + newColor.g *0.587 + newColor.b * 0.114;
    }

    gl_FragColor = grayScale;
}