const D=55;function I(o,S,t=55){const c=Math.hypot(o,S),C=c>t?t/c:1,s=o*C,n=S*C;return c>6?{x:s/t,y:n/t,kx:s,ky:n}:{x:0,y:0,kx:s,ky:n}}export{D as S,I as s};
