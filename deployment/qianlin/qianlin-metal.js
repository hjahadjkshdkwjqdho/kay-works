// The faces and four bevel steps are built from the original seal outline.
// The two orbiting bands repeat its outer contour, independently of the glyphs.
window.createQianlinMetal = async function (canvas) {
  const response = await fetch('assets/qianlin/stamp.bin');
  if (!response.ok) throw Error('Missing seal geometry');
  const buffer = await response.arrayBuffer();
  const count = new DataView(buffer).getInt32(0,true);
  const vertices = new Int16Array(buffer,4);
  const gl = canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
  if (!gl) return null;
  const program=gl.createProgram();
  function attach(type,source) {
    const shader=gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,`
    attribute vec3 point, normal;
    uniform vec3 angle;
    uniform float size;
    varying vec3 N, P;
    mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 orient(vec3 v){
      v.yz=spin(angle.x)*v.yz;
      v.xz=spin(angle.y)*v.xz;
      v.xy=spin(angle.z)*v.xy;
      return v;
    }
    void main(){
      P=orient(point/25000.)*size;
      N=orient(normal/32000.);
      gl_Position=vec4(P.xy*.715,-P.z*.35,1.-P.z*.14);
    }`);
  attach(gl.FRAGMENT_SHADER,`
    precision highp float;
    varying vec3 N,P;
    uniform float time;
    float box(float v,float w,float feather){return 1.-smoothstep(w,w+feather,abs(v));}
    void main(){
      vec3 V=normalize(vec3(0.,0.,5.)-P);
      vec3 n=normalize(N);
      // Broad softboxes reflected in the slightly crowned face and the polished edge.
      n=normalize(n+vec3(P.xy*.16,0.));
      vec3 R=reflect(-V,n);
      float u=R.x-.54*R.y+.35*sin(time*.84);
      float v=R.y+.24*R.x-.15*cos(time*.69);
      float light=.19+.35*smoothstep(-.6,.4,v)+.18*sin(9.*u+.8);
      light+=.59*box(u-.15,.075,.23)+.52*box(v-.46,.035,.095);
      light+=.91*box(u+.54,.025,.08)+.47*box(v+.44,.019,.09);
      light+=.42*box(R.z+.28,.17,.13)+.24*box(R.z-.63,.04,.04);
      light+=.115*(1.-abs(dot(n,V)))+.07*P.y;
      light+=.021*(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.54)-.5);
      vec3 c=mix(vec3(.18,.075,.023),vec3(.88,.625,.285),smoothstep(.01,.71,light));
      c=mix(c,vec3(1.,.88,.63),smoothstep(.67,1.08,light));
      c=mix(c,vec3(1.,.995,.94),smoothstep(1.,1.40,light));
      gl_FragColor=vec4(c,1.);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
  for(const [offset,name] of ['point','normal'].entries()){
    const loc=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc,3,gl.SHORT,false,12,offset*6);
  }
  gl.enable(gl.DEPTH_TEST);
  const [angle,size,time]=['angle','size','time'].map(key=>gl.getUniformLocation(program,key));
  return (t,rx,ry,phase)=>{
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(time,t);
    gl.uniform1f(size,1);
    gl.uniform3f(angle,rx,ry,0);
    gl.drawArrays(gl.TRIANGLES,0,count);
    if(phase>.001 && phase<.999){
      const arc=Math.sin(Math.PI*phase);
      gl.uniform1f(size,.87+arc*.15);
      for(const i of [-1,1]){
        gl.uniform3f(angle,rx+i*arc*1.2,ry+i*phase*6.283185,arc*i*.72);
        gl.drawArrays(gl.TRIANGLES,count,vertices.length/6-count);
      }
    }
  };
};
