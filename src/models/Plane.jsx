import {useEffect, useRef} from 'react'
import { useAnimations, useGLTF } from '@react-three/drei'
import planeScene from '../assets/3d/plane.glb'

const Plane = ({isRotating, ...props}) => {
    const ref = useRef()
    const {scene, animations} = useGLTF(planeScene)
    const { actions } = useAnimations(animations, ref)

    useEffect(() => {
        console.log("Plane",{isRotating})
        if(isRotating){
            actions['Take 001'].play()
        } else {
            actions['Take 001'].stop()
        }
    }, [actions, isRotating])
    useEffect(() => {
        console.log("Plane",{isRotating})
        // actions['Take 001'].play()
        
    }, [])
  return (
    <mesh {...props} ref={ref}>
        <primitive object={scene} />
    </mesh>
  )
}

export default Plane