# CG 2024/2025

## Group T01G01

## TP 2 Notes

- In Exercise 1, we analyzed the effects of the three Local Model Light components (Ambient, Diffuse, Specular) on the objects. We also understood the importance of the normals on the objects' rendering, especially that a single vertex can only be associated with one normal, which means that if a vertex belongs to several planes it must be duplicated to allow correct configuration of the normal vector.

![Screenshot 1](screenshots/GC-t01g01-tp3-1.png)

![Screenshot 2](screenshots/GC-t01g01-tp3-2.png)

- In Part 2 of this worksheet we built a prism. However, this time, vertices are calculated dynamically given the constructor parameters. Additionally, every face of the prism uses 4 vertice, each with their own normal vector, this vector is equal in all 4 points of the same face. This definition produces a similar effect to Constant Shading. Since the normals are equal on all vertices, using Smooth Shading, the interpolation will produce color values similiar for the whole face (assuming the light source is positioned sufficiently distanced).

![Screenshot 3](screenshots/GC-t01g01-tp3-3.png)

- In Part 3 we observed the effect of using different normals for the same geometry, in this case the normals are all perpendicular to the surface of the perfect cilinder, this modification gives a more round aspect to an otherwise rough-edged geometry.

![Screenshot 4](screenshots/GC-t01g01-tp3-4.png)