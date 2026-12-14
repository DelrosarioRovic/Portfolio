import {
  WebGLRenderer,
  Scene,
  Group,
  OrthographicCamera,
  Vector2,
  Vector3,
  Color,
  SphereGeometry,
  Mesh,
  ShaderMaterial,
  BufferGeometry,
  Line,
  LineBasicMaterial,
  Points,
  PointsMaterial,
  Float32BufferAttribute,
} from 'three'

// A studio reflection painted in view space keeps the small glass beads legible.
function beadMaterial() {
  return new ShaderMaterial({
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 vNormal;
      void main() {
        vec3 n = normalize(vNormal);
        float rim = pow(1. - max(n.z, 0.), 2.);
        float key = max(dot(n, normalize(vec3(-.55, .72, .65))), 0.);
        float bounce = max(dot(n, normalize(vec3(.6, -.8, .15))), 0.);
        vec3 tint = mix(vec3(.09, .045, .24), vec3(.58, .38, 1.), key);
        tint += vec3(.55,.45,1.) * rim + vec3(.95,.65,1.) * pow(key, 24.);
        tint += vec3(.22,.19,.8) * pow(bounce, 6.);
        gl_FragColor = vec4(tint, 1.);
      }`,
  })
}

export function createOrbit(host) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
  canvas.setAttribute('aria-hidden', 'true')
  const scene = new Scene()
  const camera = new OrthographicCamera(-1.2, 1.2, 1.2, -1.2, 0.1, 10)
  camera.position.z = 4
  const space = new Group()
  scene.add(space)

  const sphere = new SphereGeometry(1, 32, 24)
  const glass = beadMaterial()
  function bead(parent, radius) {
    const ball = new Mesh(sphere, glass)
    ball.scale.setScalar(radius)
    parent.add(ball)
    return ball
  }

  // Tilt each circular track in depth. The portrait sits in front of all tracks.
  const paths = [
    [1.04, 0.87, 0.46],
    [0.97, 1.12, -0.42],
    [0.85, 0.38, -0.24],
  ]
  const tracks = paths.map(([radius, tilt, angle], i) => {
    const track = new Group()
    track.rotation.order = 'ZXY'
    track.rotation.set(tilt, 0, angle)
    space.add(track)
    const points = []
    const colors = []
    for (let j = 0; j <= 240; j++) {
      const a = (j * Math.PI) / 120
      points.push(new Vector3(radius * Math.cos(a), radius * Math.sin(a), 0))
      const power = 0.04 + 0.7 * Math.pow(0.5 + 0.5 * Math.cos(3 * a + i), 3)
      const tint = new Color(0xb598ff).multiplyScalar(power)
      colors.push(tint.r, tint.g, tint.b)
    }
    const geometry = new BufferGeometry().setFromPoints(points)
    geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
    track.add(
      new Line(
        geometry,
        new LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.66,
        }),
      ),
    )
    return { track, radius, tilt, ball: bead(track, [0.04, 0.026, 0.021][i]) }
  })

  const satellites = [
    [-0.89, 0.05, 0.072],
    [0.87, 0.23, 0.034],
    [0.44, 0.82, 0.054],
    [-0.45, -0.8, 0.036],
    [0.63, -0.76, 0.023],
  ].map(([x, y, size]) => {
    const mesh = bead(space, size)
    mesh.position.set(x, y, 0.2)
    return { mesh, y }
  })
  const stars = []
  for (let i = 0; i < 370; i++) {
    const a = Math.random() * 2 * Math.PI
    const r = 0.37 + Math.random() * 0.8
    stars.push(r * Math.cos(a), r * Math.sin(a), Math.random() - 0.5)
  }
  const field = new Points(
    new BufferGeometry().setAttribute('position', new Float32BufferAttribute(stars, 3)),
    new PointsMaterial({ color: 0xcbb6ff, size: 0.005, transparent: true, opacity: 0.72 }),
  )
  space.add(field)

  const target = new Vector2()
  const cursor = new Vector2()
  const hero = host.closest('section')
  function move(event) {
    if (event.pointerType === 'touch') return
    const rect = hero.getBoundingClientRect()
    target.set(
      (2 * (event.clientX - rect.left)) / rect.width - 1,
      (2 * (event.clientY - rect.top)) / rect.height - 1,
    )
  }
  function center() {
    target.set(0, 0)
  }
  hero.addEventListener('pointermove', move)
  hero.addEventListener('pointerleave', center)

  let frame,
    previous = 0,
    time = 0
  function draw(now) {
    frame = requestAnimationFrame(draw)
    if (now - previous < 1000 / 45) return
    time += Math.min(now - previous, 50) / 1000
    previous = now
    cursor.lerp(target, 0.08)
    space.rotation.set(cursor.y * 0.19, cursor.x * 0.24, 0.025 * Math.sin(time * 0.5))
    field.rotation.z = time * 0.018
    tracks.forEach(({ track, radius, tilt, ball }, i) => {
      const a = time * (i % 2 ? -0.19 : 0.23) + 2.25 * i
      track.rotation.x = tilt + 0.075 * Math.sin(time * 0.5 + i)
      ball.position.set(radius * Math.cos(a), radius * Math.sin(a), 0)
    })
    satellites.forEach(({ mesh, y }, i) => {
      mesh.position.y = y + 0.033 * Math.sin(time + i)
    })
    renderer.render(scene, camera)
  }
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry.isIntersecting) frame = requestAnimationFrame(draw)
  })
  const size = new ResizeObserver(() => {
    const side = host.clientWidth * 1.2
    renderer.setSize(side, side, false)
  })
  host.prepend(canvas)
  visibility.observe(host)
  size.observe(host)

  return () => {
    cancelAnimationFrame(frame)
    visibility.disconnect()
    size.disconnect()
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', center)
    scene.traverse((object) => {
      object.geometry?.dispose()
      object.material?.dispose()
    })
    renderer.dispose()
    canvas.remove()
  }
}
