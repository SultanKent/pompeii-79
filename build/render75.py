# All offsets are relative to the surveyed inner faces. Keep all 3.17 m
# between plaster lines and carry the new masonry outwards, beneath the roof.
cut('for(let M of[0,3.17]){let w=m(27.6,M)', 'n("miccio",m(3.02,0)', '''
for(const M of [0,3.17]){
 const side=M?1:-1,A=(s,z)=>m(s,M+side*z),rot=U0(p),d=.35;
 const corners=[A(-.8,0),A(27.6,0),A(27.6,d),A(-.8,d)];
 const face=(a,b,outer)=>{
    u.wall(a,b,-.035,1.125,outer?'#9a392b':'#9f3527','wall',false);
    u.wall(a,b,1.09,3.66,outer?'#e6bd88':M?'#efcd91':'#f5d6a3','wall',false);
 };
 for(let j=0;j<4;j++)face(corners[j],corners[(j+1)%4],j===2);
 u.nav.wall(A(-.8,d/2),A(27.6,d/2),d/2);
 const course=(y,h,width,paint,material='flat')=>u.box(A(13.4,d/2),y,28.42,h,width,paint,rot,material);
 course(.108,.216,.408,'#643533','rock');
 course(1.065,.063,.392,R0);
 course(1.115,.024,.372,'#c58250');
 course(3.96,.118,.408,u1,'wood');
 course(4.62,.198,.465,'#8c5538','wood');
 course(5,.31,.614,e3,'tile');
 // A bonded pier at each end, with a capped return at the open mouth.
 for(const s of [-.75,27.56]){
   u.box(A(s,d/2),2.406,.46,4.82,.482,'#dfbf94',rot,'wall');
   u.box(A(s,d/2),.531,.494,1.084,.509,'#8f3929',rot,'wall');
   u.box(A(s,d/2),.116,.557,.232,.582,'#724b40',rot,'rock');
   u.box(A(s,d/2),1.083,.526,.078,.546,R0,rot,'rock');
   u.box(A(s,d/2),4.493,.567,.201,.601,'#f2cea0',rot,'rock')
 }
 // Keep the pilasters outside. The inner surface carries the graffiti.
 for(let f=0;f<8;f++){
   const s=f*3.43+.09;
   u.box(A(s,d+.041),2.398,.36,4.79,.132,mr,rot,"brick");
   for(const y of [.4,1.1,3.81,4.54])u.box(A(s,d+.053),y,.443,.142,.19,R0,rot);
   for(const z of [-.014,d+.017]){
    u.box(A(s+1.72,z),3.26,1.18,.621,.052,G3,rot);
    for(let j=-2;j<=2;j++)u.box(A(s+1.72+j*.201,z+(z<0?-.034:.034)),3.26,.05,.621,.048,u1,rot,'wood');
    for(let j of [-1,1])u.box(A(s+1.72,z),3.26+j*.327,1.338,.091,.166,R0,rot)
   }
 }
}
for(const end of [-.75,27.56])u.rod(m(end,-.49),m(end,3.66),4.78,.434,.652,'#805036','wood');
u.box(m(13.38,1.585),4.84,28.99,.19,4.188,u1,U0(p),"wood");
u.box(m(13.38,1.585),4.997,29.06,.154,4.29,e3,U0(p),"tile");
for(let M=0;M<28;M+=2.6)u.rod(m(M,-.16),m(M,3.33),4.473,.29,.26,u1,'wood');
''')
# Close the exposed outer end of the Eumachia north portico.
change('face(g,[-.15,0],[-.15,.45],0,6.15,earth);','''face(g,[-.15,0],[-.15,.45],0,6.15,earth);
 face(g,[66.47,0],[66.47,.442],0,1.03,u8);
 face(g,[66.47,0],[66.47,.442],1.03,5.12,earth);''')
# Transition between full height defences and low waterfront parapet.
change('o=!e||G(e.b,t.a)>.001,r=!n||G(n.a,t.b)>.001;i.nav','o=!e||G(e.b,t.a)>.001||coast52(e),r=!n||G(n.a,t.b)>.001||coast52(n);i.nav')
# Theatre seating is a closed bowl. Give the two end faces solid returns
# under the coping, without placing blocking volumes over the stairs.
change('i.wall(a(f,e),a(d,e),0,u+.37,m3,"brick")','''i.wall(a(f,e),a(d,e),0,u+.37,m3,"brick"),
 i.wall(a(f,e-.34),a(d,e-.34),0,u+.36,'#c79970','brick',false),
 (S===0||S===39)&&i.wall(a(S===0?f:d,e-.34),a(S===0?f:d,e),0,u+.37,m3,'brick',false)''')
change('i.wall(a(S,d),a(S,d+r),0,(f+1)*.42,m3,"brick")','''i.wall(a(S,d),a(S,d+r),0,(f+1)*.42,m3,"brick");
 const A=a(S,d),B=a(S,d+r),o75=Z(A,e1(pt),-.18),p75=Z(B,e1(pt),-.18),rise=(f+1)*.42;
 i.wall(o75,p75,0,rise,'#c19672','brick',false);if(f===o-1)i.wall(B,p75,0,rise,'#be916d','brick',false);
 i.wall(A,o75,f*.42,.42,m3,'brick',false);
 i.quad(Q(A,rise),Q(B,rise),Q(p75,rise),Q(o75,rise),l1,'marble',.53,.18)''')
change("i.wall(Z(a,r,-.52),Z(b,r,-.52),-.07,S+.09,'#97523a','brick',false);","""i.wall(Z(a,r,-.52),Z(b,r,-.52),-.07,S+.09,'#97523a','brick',false);
 for(const j of [0,1]){
  const neighbor=(e+2*j-1+96)%96;
  if(gangway62(neighbor)||neighbor===70)i.wall(Z(j?b:a,r,-.52),Z(j?b:a,r,.07),-.07,S+.09,'#a75c40','brick',false)
 }""")
change("i.quad(Q(q(r),.068),Q(q(s),F+.068),Q(q(s),F+.68),Q(q(r),.68),'#cfa078','rock',6,.3)","""i.quad(Q(q(r),.068),Q(q(s),F+.068),Q(q(s),F+.68),Q(q(r),.68),'#cfa078','rock',6,.3);
      i.wall(r,q(r),-.13,.81,'#ad6946','brick',false);
      i.wall(s,q(s),F-.13,.81,'#ad6946','brick',false)""")
change("i.wall(a,b,-.04,F+.05,'#b3724d','brick',true)","i.rod(a,b,F/2-.015,F+.05,.196,'#b3724d','brick',true)")
change("i.wall(at(-53.45,z),at(-48.08,z),0,2.96,'#b57d5a','brick')","i.rod(at(-53.45,z),at(-48.08,z),1.48,2.96,.19,'#b57d5a','brick',true)")
# Static, precomputed fits for realia. The shelf's back edge remains in
# the wall. Move its lip, braces and the objects together, never the text.
fits=P('mounts75.json').read_text('utf8')
change('function Ug(i,t,e){','const mounts75='+fits+';function Ug(i,t,e){')
change('for(const T of n){const U=T.spot,N=U.mesh;if(!f&&!U.objects)', '''for(const T of n){const U=T.spot,N=U.mesh;
 const fit75=U.objects&&mounts75[U.key];
 if(fit75){
  const [dx,dz,width]=fit75,a=N.rotation.y;
  T.width=width;
  const x=N.position.x+Math.cos(a)*dx+Math.sin(a)*dz,z=N.position.z-Math.sin(a)*dx+Math.cos(a)*dz;
  N.position.x=x;N.position.z=z;U.p=[x,z];
  N.userData.mount75=dz;
  N.geometry.dispose();N.geometry=new i3(width,T.height)
 }
 if(!f&&!U.objects)''')
change('L(0,k-.033,b*.5-.035,e,.066,b,m,y)','const rear75=i.userData.mount75||0;L(0,k-.033,b*.5-.035-rear75*.5,e,.066,b+rear75,m,y)')
change('L(T,k-.119,.008,.073,.185,.07,"#784227")','L(T,k-.119,-.012-rear75/2,.073,.185,.131+rear75,"#784227")')
