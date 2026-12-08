// Blocky characters: Santa's sleigh with reindeer, and the walking explorer.
const Box = ({ size, color, glow, ...props }) => (
  <mesh castShadow={!glow} {...props}>
    <boxGeometry args={size} />
    {glow ? <meshBasicMaterial color={color} toneMapped={false} /> : <meshLambertMaterial color={color} />}
  </mesh>
)

const RED = '#c8202f'
const WHITE = '#f6f3ea'
const GOLD = '#e8b923'
const FUR = '#8a5a35'
const ANTLER = '#e3cfa5'

// A blocky reindeer facing +z. Legs are refs so they can gallop.
export const Reindeer = ({ legs, rudolph, ...props }) => (
  <group {...props}>
    <Box size={[0.5, 0.45, 1.0]} color={FUR} position={[0, 0.75, 0]} />
    <Box size={[0.52, 0.2, 0.3]} color={WHITE} position={[0, 0.6, 0.38]} />
    {/* neck + head */}
    <Box size={[0.26, 0.45, 0.26]} color={FUR} position={[0, 1.05, 0.45]} rotation={[0.35, 0, 0]} />
    <Box size={[0.34, 0.32, 0.46]} color={FUR} position={[0, 1.3, 0.62]} />
    <Box size={[0.08, 0.08, 0.02]} color='#111' position={[-0.1, 1.36, 0.85]} />
    <Box size={[0.08, 0.08, 0.02]} color='#111' position={[0.1, 1.36, 0.85]} />
    <Box size={[0.14, 0.14, 0.12]} color={rudolph ? '#ff2a2a' : '#3b2416'} glow={rudolph} position={[0, 1.24, 0.9]} />
    {/* antlers */}
    {[-1, 1].map((s) => (
      <group key={s} position={[0.12 * s, 1.5, 0.55]}>
        <Box size={[0.07, 0.35, 0.07]} color={ANTLER} position={[0.05 * s, 0.15, 0]} rotation={[0, 0, -0.35 * s]} />
        <Box size={[0.22, 0.07, 0.07]} color={ANTLER} position={[0.16 * s, 0.25, 0]} />
        <Box size={[0.07, 0.18, 0.07]} color={ANTLER} position={[0.24 * s, 0.36, 0]} />
      </group>
    ))}
    {/* legs */}
    {[[-0.16, 0.35], [0.16, 0.35], [-0.16, -0.35], [0.16, -0.35]].map(([x, z], i) => (
      <group key={i} position={[x, 0.55, z]} ref={(r) => (legs.current[i + (rudolph ? 0 : 4)] = r)}>
        <Box size={[0.12, 0.55, 0.12]} color={FUR} position={[0, -0.27, 0]} />
      </group>
    ))}
    {/* tail */}
    <Box size={[0.14, 0.14, 0.1]} color={WHITE} position={[0, 0.85, -0.52]} />
  </group>
)

// Santa sitting in his sleigh, facing +z
export const SantaSleigh = () => (
  <group>
    {/* runners */}
    {[-0.45, 0.45].map((x) => (
      <group key={x}>
        <Box size={[0.08, 0.08, 1.9]} color={GOLD} position={[x, 0.05, 0]} />
        <Box size={[0.08, 0.45, 0.08]} color={GOLD} position={[x, 0.25, 0.92]} rotation={[-0.3, 0, 0]} />
        <Box size={[0.08, 0.3, 0.08]} color={GOLD} position={[x, 0.2, -0.5]} />
        <Box size={[0.08, 0.3, 0.08]} color={GOLD} position={[x, 0.2, 0.4]} />
      </group>
    ))}
    {/* body */}
    <Box size={[1.1, 0.5, 1.5]} color={RED} position={[0, 0.6, 0]} />
    <Box size={[1.14, 0.08, 1.54]} color={GOLD} position={[0, 0.88, 0]} />
    <Box size={[1.1, 0.6, 0.25]} color={RED} position={[0, 1.05, -0.65]} />
    <Box size={[1.1, 0.25, 0.2]} color={RED} position={[0, 0.95, 0.7]} />
    {/* gift sack */}
    <Box size={[0.6, 0.6, 0.5]} color='#7a5230' position={[0, 1.15, -0.3]} />
    <Box size={[0.25, 0.2, 0.25]} color='#7a5230' position={[0, 1.55, -0.3]} />
    <Box size={[0.3, 0.3, 0.3]} color='#2ea84f' position={[0.3, 1.35, -0.45]} />
    {/* santa */}
    <group position={[0, 0.85, 0.22]}>
      <Box size={[0.62, 0.62, 0.45]} color={RED} position={[0, 0.35, 0]} />
      <Box size={[0.64, 0.1, 0.47]} color='#1b1b1b' position={[0, 0.18, 0]} />
      <Box size={[0.14, 0.12, 0.05]} color={GOLD} position={[0, 0.18, 0.24]} />
      <Box size={[0.08, 0.5, 0.06]} color={WHITE} position={[0, 0.4, 0.23]} />
      {/* arms holding the reins */}
      <Box size={[0.18, 0.18, 0.45]} color={RED} position={[-0.38, 0.45, 0.2]} />
      <Box size={[0.18, 0.18, 0.45]} color={RED} position={[0.38, 0.45, 0.2]} />
      <Box size={[0.16, 0.16, 0.12]} color='#1b1b1b' position={[-0.38, 0.45, 0.46]} />
      <Box size={[0.16, 0.16, 0.12]} color='#1b1b1b' position={[0.38, 0.45, 0.46]} />
      {/* head, beard, hat */}
      <Box size={[0.42, 0.4, 0.4]} color='#f0c2a0' position={[0, 0.86, 0]} />
      <Box size={[0.46, 0.32, 0.12]} color={WHITE} position={[0, 0.72, 0.18]} />
      <Box size={[0.3, 0.06, 0.06]} color={WHITE} position={[0, 0.92, 0.215]} />
      <Box size={[0.07, 0.07, 0.02]} color='#111' position={[-0.1, 0.98, 0.205]} />
      <Box size={[0.07, 0.07, 0.02]} color='#111' position={[0.1, 0.98, 0.205]} />
      <Box size={[0.08, 0.08, 0.06]} color='#e08a7a' position={[0, 0.9, 0.23]} />
      <Box size={[0.48, 0.1, 0.46]} color={WHITE} position={[0, 1.08, 0]} />
      <Box size={[0.38, 0.22, 0.38]} color={RED} position={[0, 1.24, -0.02]} />
      <Box size={[0.22, 0.18, 0.22]} color={RED} position={[0, 1.42, -0.1]} rotation={[-0.4, 0, 0]} />
      <Box size={[0.14, 0.14, 0.14]} color={WHITE} position={[0, 1.5, -0.24]} />
    </group>
  </group>
)

// Two reindeer in front of the sleigh, Rudolph in the lead
export const Team = ({ legs }) => (
  <group>
    <Reindeer legs={legs} position={[0, 0, 2.4]} />
    <Reindeer legs={legs} rudolph position={[0, 0, 3.9]} />
    {/* reins */}
    {[-0.3, 0.3].map((x) => (
      <Box key={x} size={[0.03, 0.03, 3.4]} color='#3b2416' position={[x, 1.1, 2.0]} rotation={[0.08, 0, 0]} />
    ))}
  </group>
)


const COAT = '#c8202f'
const SKIN = '#e0ac85'
const HAIR = '#2b1a12'

// The walking explorer, facing +z: winter coat, scarf, beanie and long hair.
// `limbs` collects refs for legs (0, 1) and arms (2, 3) so they can swing.
export const Walker = ({ limbs }) => {
  const set = (i) => (r) => (limbs.current[i] = r)
  return (
    <group>
      {/* legs + boots */}
      {[-0.12, 0.12].map((x, i) => (
        <group key={x} position={[x, 0.72, 0]} ref={set(i)}>
          <Box size={[0.2, 0.55, 0.22]} color='#2a2f45' position={[0, -0.3, 0]} />
          <Box size={[0.23, 0.2, 0.3]} color='#5a3a24' position={[0, -0.62, 0.03]} />
        </group>
      ))}
      {/* coat: body + flared hem */}
      <Box size={[0.5, 0.62, 0.3]} color={COAT} position={[0, 1.13, 0]} />
      <Box size={[0.6, 0.3, 0.38]} color={COAT} position={[0, 0.78, 0]} />
      <Box size={[0.62, 0.05, 0.4]} color={WHITE} position={[0, 0.64, 0]} />
      {[0.95, 1.1, 1.25].map((y) => (
        <Box key={y} size={[0.05, 0.05, 0.02]} color={GOLD} position={[0, y, 0.16]} />
      ))}
      {/* scarf */}
      <Box size={[0.54, 0.12, 0.36]} color='#1f7a4a' position={[0, 1.46, 0]} />
      <Box size={[0.12, 0.34, 0.05]} color='#1f7a4a' position={[0.14, 1.27, 0.18]} />
      {/* arms + mittens */}
      {[-0.33, 0.33].map((x, i) => (
        <group key={x} position={[x, 1.42, 0]} ref={set(i + 2)}>
          <Box size={[0.16, 0.56, 0.2]} color={COAT} position={[0, -0.27, 0]} />
          <Box size={[0.17, 0.14, 0.21]} color={WHITE} position={[0, -0.6, 0]} />
        </group>
      ))}
      {/* head */}
      <Box size={[0.46, 0.46, 0.44]} color={SKIN} position={[0, 1.76, 0]} />
      <Box size={[0.07, 0.07, 0.02]} color='#1b1b2f' position={[-0.1, 1.79, 0.225]} />
      <Box size={[0.07, 0.07, 0.02]} color='#1b1b2f' position={[0.1, 1.79, 0.225]} />
      <Box size={[0.09, 0.05, 0.02]} color='#e87a7a' position={[-0.16, 1.68, 0.225]} />
      <Box size={[0.09, 0.05, 0.02]} color='#e87a7a' position={[0.16, 1.68, 0.225]} />
      <Box size={[0.12, 0.03, 0.02]} color='#a8423f' position={[0, 1.63, 0.225]} />
      {/* long hair: fringe, sides and back down past the shoulders */}
      <Box size={[0.5, 0.1, 0.12]} color={HAIR} position={[0, 1.95, 0.18]} />
      <Box size={[0.08, 0.5, 0.46]} color={HAIR} position={[-0.26, 1.66, -0.02]} />
      <Box size={[0.08, 0.5, 0.46]} color={HAIR} position={[0.26, 1.66, -0.02]} />
      <Box size={[0.52, 0.75, 0.1]} color={HAIR} position={[0, 1.55, -0.26]} />
      {/* beanie + pom-pom */}
      <Box size={[0.52, 0.18, 0.5]} color={COAT} position={[0, 2.05, -0.01]} />
      <Box size={[0.54, 0.07, 0.52]} color={WHITE} position={[0, 1.97, -0.01]} />
      <Box size={[0.16, 0.16, 0.16]} color={WHITE} position={[0, 2.21, -0.03]} />
    </group>
  )
}
