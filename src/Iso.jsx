import React from 'react';

// Small three-dimensional drawings of planned places, built from boxes and roofs.
const px = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - z];
const pts = (list) => list.map((p) => px(...p).map((n) => n.toFixed(1)).join(',')).join(' ');
const Face = ({ p, fill }) => <polygon points={pts(p)} fill={fill} />;

function Box({ x, y, z = 0, w, d, h, top = '#fffaf0', left = '#eadfca', right = '#cdbb9b' }) {
  return (
    <>
      <Face fill={left} p={[[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]} />
      <Face fill={right} p={[[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]} />
      <Face fill={top} p={[[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]} />
    </>
  );
}

// Hipped roof in terracotta, with a small overhang
function Roof({ x, y, z, w, d, h = 16, o = 4 }) {
  const a = [x - o, y - o, z], b = [x + w + o, y - o, z], c = [x + w + o, y + d + o, z], e = [x - o, y + d + o, z];
  const long = w >= d;
  const r1 = long ? [x + d / 2, y + d / 2, z + h] : [x + w / 2, y + w / 2, z + h];
  const r2 = long ? [x + w - d / 2, y + d / 2, z + h] : [x + w / 2, y + d - w / 2, z + h];
  return (
    <>
      <Face fill="#8d3420" p={long ? [a, b, r2, r1] : [a, r1, r2, e]} />
      <Face fill="#c9583a" p={long ? [e, c, r2, r1] : [e, c, r2]} />
      <Face fill="#a8402a" p={long ? [b, c, r2] : [b, c, r2, r1]} />
    </>
  );
}

// Openings on the front-left (l) and front-right (r) walls
const WinL = ({ x, y, z, w = 9, h = 11, fill = '#2f7378' }) => (
  <Face fill={fill} p={[[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]]} />
);
const WinR = ({ x, y, z, w = 9, h = 11, fill = '#205257' }) => (
  <Face fill={fill} p={[[x, y, z], [x, y + w, z], [x, y + w, z + h], [x, y, z + h]]} />
);

function Tree({ x, y, s = 1 }) {
  const [cx, cy] = px(x, y, 0);
  return (
    <g>
      <rect x={cx - 1.5} y={cy - 10 * s} width="3" height={10 * s} fill="#7a5a3a" />
      <circle cx={cx} cy={cy - 17 * s} r={9 * s} fill="#2f7a4c" />
      <circle cx={cx - 3 * s} cy={cy - 20 * s} r={5.5 * s} fill="#4b9b63" />
    </g>
  );
}

const SCENES = {
  villa: (
    <>
      <Tree x={12} y={20} />
      <Box x={34} y={24} w={52} d={48} h={30} />
      <Box x={40} y={30} z={30} w={40} d={36} h={24} />
      <Roof x={40} y={30} z={54} w={40} d={36} />
      {[40, 54, 68].map((x) => <WinL key={x} x={x} y={72} z={8} w={10} h={15} />)}
      {[32, 50].map((y) => <WinR key={y} x={86} y={y} z={9} w={11} h={13} />)}
      {[46, 62].map((x) => <WinL key={x} x={x} y={66} z={36} />)}
      <WinR x={80} y={42} z={36} />
      <Tree x={24} y={98} s={0.8} />
      <Tree x={104} y={70} />
    </>
  ),
  farm: (
    <>
      <Tree x={14} y={16} s={1.2} />
      <Tree x={44} y={10} />
      <Box x={24} y={34} w={76} d={34} h={22} />
      <Roof x={24} y={34} z={22} w={76} d={34} h={18} />
      {[30, 46, 62, 78].map((x) => <WinL key={x} x={x} y={68} z={5} w={10} h={12} />)}
      <WinR x={100} y={44} z={5} w={12} h={12} />
      <Tree x={14} y={76} s={1.1} />
      <Tree x={36} y={100} />
      <Tree x={70} y={102} s={1.2} />
      <Tree x={104} y={96} s={0.9} />
    </>
  ),
  smart: (
    <>
      <Tree x={16} y={22} />
      <Box x={28} y={28} w={64} d={50} h={26} left="#e8efee" right="#bcd0ce" top="#fff" />
      <Box x={28} y={28} z={26} w={42} d={50} h={24} left="#f5f8f7" right="#cfdfdd" top="#fff" />
      <WinL x={34} y={78} z={5} w={28} h={16} />
      <WinL x={34} y={78} z={32} w={28} h={12} fill="#d9b36c" />
      <WinR x={92} y={38} z={6} w={28} h={14} />
      <WinR x={70} y={38} z={32} w={28} h={12} fill="#b98f45" />
      {[34, 48].map((x) => (
        <Face key={x} fill="#1d4d80" p={[[x, 34, 54], [x + 11, 34, 54], [x + 11, 62, 50], [x, 62, 50]]} />
      ))}
      <g fill="none" stroke="#d9b36c" strokeWidth="2.5" strokeLinecap="round" className="iso-signal">
        <path d="M34 -18a10 10 0 0 1 14 0" />
        <path d="M29 -24a17 17 0 0 1 24 0" />
      </g>
      <Tree x={106} y={92} s={0.9} />
    </>
  ),
  resort: (
    <>
      <Box x={14} y={14} w={34} d={74} h={52} />
      <Box x={48} y={14} w={48} d={28} h={36} />
      {[8, 22, 36].map((z) => [46, 60, 74].map((y) => <WinR key={z + '-' + y} x={48} y={y} z={z} w={9} h={8} />))}
      {[8, 22].map((z) => [54, 68, 82].map((x) => <WinL key={z + '-' + x} x={x} y={42} z={z} w={9} h={8} />))}
      <Roof x={14} y={14} z={52} w={34} d={74} h={14} />
      <Face fill="#58c4cf" p={[[62, 56, 0.5], [102, 56, 0.5], [102, 92, 0.5], [62, 92, 0.5]]} />
      <Face fill="#8adfe6" p={[[68, 62, 0.5], [86, 62, 0.5], [78, 80, 0.5], [68, 80, 0.5]]} />
      <Tree x={108} y={46} />
      <Tree x={50} y={106} s={0.9} />
    </>
  ),
  shops: (
    <>
      <Box x={16} y={24} w={88} d={36} h={48} />
      {[22, 43, 64, 85].map((x) => (
        <g key={x}>
          <WinL x={x} y={60} z={2} w={15} h={15} />
          <Face fill={x % 2 ? '#d9b36c' : '#a8402a'} p={[[x - 2, 60, 20], [x + 17, 60, 20], [x + 17, 68, 15], [x - 2, 68, 15]]} />
          <WinL x={x + 2} y={60} z={29} w={11} h={12} />
        </g>
      ))}
      <WinR x={104} y={32} z={4} w={18} h={15} />
      <WinR x={104} y={32} z={29} w={18} h={12} />
      <Tree x={28} y={92} s={0.9} />
      <Tree x={62} y={94} s={0.9} />
      <Tree x={96} y={92} s={0.9} />
    </>
  ),
};

export default function Iso({ scene, title }) {
  return (
    <span className="iso" role="img" aria-label={title || 'Drawing of a planned ' + scene}>
      <svg viewBox="-112 -50 224 192" aria-hidden="true">
        <ellipse className="iso-shadow" cx="0" cy="124" rx="92" ry="14" />
        <g className="iso-float">
          <Box x={0} y={0} z={-10} w={120} d={120} h={10} top="#8cb878" left="#6d5136" right="#54402c" />
          {SCENES[scene]}
        </g>
      </svg>
    </span>
  );
}
