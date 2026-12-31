import{I as f,P as d,ak as l,al as o,n as h,k as c,aC as g}from"./SkeletonUtils-Bhn7Yv9A.js";class v extends f{constructor(e,t=()=>0){const a=new d(.32,.32).rotateX(-Math.PI/2),s=new l(new Float32Array(e),1);a.setAttribute("fade",s.setUsage(o)),super(a,new h({transparent:!0,depthWrite:!1,vertexShader:`
        attribute float fade;
        varying float strength;
        varying vec2 offset;
        void main() {
          strength = fade;
          offset = uv * 2.0 - 1.0;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        varying float strength;
        varying vec2 offset;
        void main() {
          float a = max(0.0, 1.0 - dot(offset, offset));
          gl_FragColor = vec4(.065, .045, .09, .48 * strength * a * a * a);
        }`}),e),this.support=t,this.transform=new c,this.fade=s,this.instanceMatrix.setUsage(o),this.frustumCulled=!1}pose(e,t,a=!0,s=1){const r=t.left.planted||t.right.planted?t.y:this.support(t),n=g.clamp((t.y-r)/.38,0,1),i=s*(1+.45*n);this.setMatrixAt(e,this.transform.makeScale(i,1,i).setPosition(t.x,r+.002,t.z)),this.fade.setX(e,a?(1-n)**2:0),this.instanceMatrix.needsUpdate=this.fade.needsUpdate=!0}}export{v as PigeonShadows};
