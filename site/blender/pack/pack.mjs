// 게임 모델을 눌러 담고, 휴대폰용으로 면을 줄인 것을 lite/에 따로 만든다.
// 사용: node pack.mjs <boramae|seoul|race> [폴더]   폴더를 주지 않으면 public 아래를 그 자리에서 고친다.
// 들어가는 것은 Blender가 내보낸 <이름>.glb이고, 나오는 것은 gzip으로 한 번 더 누른 <이름>.bin이다. 다 쓴 .glb는 지운다.
// .glb가 없으면 이미 있는 .bin으로 lite/만 다시 만든다.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync, gzipSync } from 'node:zlib'
import { Logger, NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions'
import { dedup, prune, reorder, simplify, textureCompress, weld } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'
import sharp from 'sharp'

const game = process.argv[2]
const dir = process.argv[3] ?? join(import.meta.dirname, '../../public', game)

/** 휴대폰용의 [남길 면의 비율, 허용 오차(모델 크기에 대한 비율)]. 여기 없는 파일은 휴대폰도 같은 것을 쓴다. */
const LITE = {
  boramae: { walkers: [0.4, 0.004], home: [0.35, 0.002], trees: [0.4, 0.02], street: [0.45, 0.004], hazards: [0.5, 0.004], props: [0.5, 0.003], school: [0.6, 0.001], people: [0.5, 0.004], folk: [0.5, 0.004], bot: [0.5, 0.004], plow: [0.5, 0.004], c123: [0.5, 0.002], f4: [0.6, 0.002], f5: [0.6, 0.002] },
  seoul: { street: [0.5, 0.02], landmarks: [0.6, 0.002], drones: [0.5, 0.004] },
  race: { pebble: [0.45, 0.004], breeze: [0.45, 0.004], gull: [0.45, 0.004], boulder: [0.45, 0.004], cloud: [0.45, 0.004], swallow: [0.45, 0.004], bolt: [0.45, 0.004], sedan: [0.35, 0.006], van: [0.35, 0.006] }
}[game]
if (!LITE) throw new Error('boramae, seoul, race 가운데 하나를 적어 주세요.')

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })

/** 눈에 띄지 않을 만큼만 숫자를 다듬는다. 좌표는 소수(float32) 그대로 두므로 게임 코드가 그대로 읽는다. */
function trim(doc) {
  const seen = new Set()
  for (const mesh of doc.getRoot().listMeshes())
    for (const primitive of mesh.listPrimitives())
      for (const name of primitive.listSemantics()) {
        const a = primitive.getAttribute(name)
        if (seen.has(a)) continue
        seen.add(a)
        const count = a.getCount()
        const size = a.getElementSize()
        const v = new Float32Array(count * size)
        for (let i = 0, e = []; i < count; i++) v.set(a.getElement(i, e), i * size)
        if (name === 'POSITION') {
          const reach = v.reduce((m, n) => Math.max(m, Math.abs(n)), 0)
          const step = reach < 6 ? 2048 : reach < 40 ? 512 : 128
          a.setArray(v.map((n) => Math.round(n * step) / step))
        } else if (name === 'NORMAL') {
          // 10비트로 다듬어 16비트에 담는다.
          a.setNormalized(true).setArray(Int16Array.from(v, (n) => Math.max(-32767, Math.min(32767, Math.round(n * 511) * 64))))
        } else if (name === 'COLOR_0') a.setNormalized(true).setArray(Uint8Array.from(v, (n) => Math.round(Math.min(1, Math.max(0, n)) * 255)))
        else if (name === 'TEXCOORD_0' && v.every((n) => n >= 0 && n <= 1)) a.setNormalized(true).setArray(Uint16Array.from(v, (n) => Math.round(n * 4095) * 16.0037))
        else if (name === 'WEIGHTS_0') {
          const w = new Uint8Array(v.length)
          for (let i = 0; i < count; i++) {
            const part = [...v.subarray(i * 4, i * 4 + 4)]
            const sum = part.reduce((m, n) => m + n, 0) || 1
            const bytes = part.map((n) => Math.round((n / sum) * 255))
            bytes[part.indexOf(Math.max(...part))] += 255 - bytes.reduce((m, n) => m + n, 0)
            w.set(bytes, i * 4)
          }
          a.setNormalized(true).setArray(w)
        }
      }
}

const faces = (doc) => doc.getRoot().listMeshes().reduce((n, m) => n + m.listPrimitives().reduce((k, p) => k + (p.getIndices()?.getCount() ?? 0) / 3, 0), 0)
const keep = { keepLeaves: true, keepAttributes: true, keepExtras: true, keepIndices: true, keepSolidTextures: true }

async function save(doc, file) {
  doc.createExtension(KHRMeshQuantization).setRequired(true)
  doc.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE })
  const data = gzipSync(await io.writeBinary(doc), { level: 9 })
  writeFileSync(file, data)
  return Math.round(data.length / 1024)
}
async function open(data) {
  const doc = await io.readBinary(new Uint8Array(data))
  return doc.setLogger(new Logger(Logger.Verbosity.WARN))
}

mkdirSync(join(dir, 'lite'), { recursive: true })
const fresh = readdirSync(dir).filter((f) => f.endsWith('.glb')).map((f) => f.slice(0, -4))
for (const name of new Set([...fresh, ...Object.keys(LITE)])) {
  const source = join(dir, `${name}.glb`)
  const path = join(dir, `${name}.bin`)
  let line = name
  if (existsSync(source)) {
    const raw = readFileSync(source)
    const doc = await open(raw)
    trim(doc)
    await doc.transform(dedup({ propertyTypes: ['Accessor'] }), weld(), reorder({ encoder: MeshoptEncoder, target: 'size' }), prune(keep))
    line += `: ${Math.round(raw.length / 1024)}KB → ${await save(doc, path)}KB`
    rmSync(source)
  }
  if (LITE[name]) {
    const [ratio, error] = LITE[name]
    const light = await open(gunzipSync(readFileSync(path)))
    const full = faces(light)
    await light.transform(simplify({ simplifier: MeshoptSimplifier, ratio, error }), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 80 }), reorder({ encoder: MeshoptEncoder, target: 'size' }), prune(keep))
    line += `, 휴대폰 ${await save(light, join(dir, 'lite', `${name}.bin`))}KB (면 ${full} → ${faces(light)})`
  }
  console.log(line)
}
