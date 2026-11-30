import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ── Assets ────────────────────────────────────────────────────────────────────
const MUSIC_URL = staticFile("assets/music.mp3");

const VO: Record<number, string> = {
  2: staticFile("assets/vo2.mp3"),
  3: staticFile("assets/vo3.mp3"),
  4: staticFile("assets/vo4.mp3"),
  5: staticFile("assets/vo5.mp3"),
  6: staticFile("assets/vo6.mp3"),
  7: staticFile("assets/vo7.mp3"),
};

const IMG: Record<string, string> = {
  cafe:  staticFile("assets/img-cafe.jpg"),
  phone: staticFile("assets/img-phone.jpg"),
  desk:  staticFile("assets/img-desk.jpg"),
  city:  staticFile("assets/img-city.jpg"),
};

// ── Design tokens ─────────────────────────────────────────────────────────────
const NAVY = "#0A0A14";
const NEON = "#00E5FF";
const WHITE = "#FFFFFF";
const GRAY = "#AAAACC";

// ── Helpers ───────────────────────────────────────────────────────────────────
const fadeIn = (frame: number, delay = 0, dur = 15) =>
  interpolate(frame, [delay, delay + dur], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

function SceneBg({ imgKey, overlay = 0.45 }: { imgKey?: string; overlay?: number }) {
  return (
    <AbsoluteFill>
      {imgKey ? (
        <>
          <Img
            src={IMG[imgKey]}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <AbsoluteFill style={{ background: `rgba(10,10,20,${overlay})` }} />
        </>
      ) : (
        <AbsoluteFill style={{ background: NAVY }}>
          <Particles />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}

function Particles() {
  return (
    <svg width="100%" height="100%" style={{ position: "absolute", opacity: 0.15 }}>
      {Array.from({ length: 30 }).map((_, i) => (
        <circle
          key={i}
          cx={`${((i * 137.5) % 100).toFixed(1)}%`}
          cy={`${((i * 97.3) % 100).toFixed(1)}%`}
          r="2"
          fill={NEON}
        />
      ))}
    </svg>
  );
}

function NeonText({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span
      style={{
        color: NEON,
        textShadow: `0 0 20px ${NEON}88`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

// ── Scene 1: Hook (0–4s = frames 0–119) ─────────────────────────────────────
function Scene1() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const op = fadeIn(frame, 0, 20);
  const springVal = spring({ frame, fps, config: { damping: 20 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <SceneBg />
      <div
        style={{
          opacity: op,
          transform: `scale(${interpolate(springVal, [0, 1], [0.9, 1])})`,
          textAlign: "center",
          padding: "0 80px",
        }}
      >
        <p style={{ fontSize: 56, fontWeight: 800, color: WHITE, lineHeight: 1.3, margin: 0 }}>
          OpenAI vừa ra mắt
        </p>
        <p style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.3, margin: 0 }}>
          <NeonText>ChatGPT Ads AI Agent</NeonText>
        </p>
        <p style={{ fontSize: 48, fontWeight: 400, color: GRAY, marginTop: 24 }}>
          Và nó sẽ thay đổi cách bạn chạy quảng cáo.
        </p>
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 2: Problem (4–12s = frames 120–359) ────────────────────────────────
function Scene2() {
  const frame = useCurrentFrame();
  const lines = [
    "Khách hỏi — bạn chưa kịp trả lời.",
    "Quảng cáo chạy — lead lạnh dần.",
    "Bạn chưa từng viết ra quy trình tự động nào.",
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px" }}>
      <SceneBg imgKey="cafe" overlay={0.45} />
      <div>
        {lines.map((line, i) => (
          <p
            key={i}
            style={{
              fontSize: 52,
              fontWeight: 600,
              color: i === 2 ? NEON : WHITE,
              lineHeight: 1.4,
              margin: "0 0 32px",
              opacity: fadeIn(frame, i * 25, 20),
              transform: `translateX(${interpolate(fadeIn(frame, i * 25, 20), [0, 1], [-40, 0])}px)`,
              textShadow: i === 2 ? `0 0 24px ${NEON}66` : undefined,
            }}
          >
            {line}
          </p>
        ))}
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 3: ChatGPT Ads demo (12–21s = frames 360–629) ─────────────────────
function Scene3() {
  const frame = useCurrentFrame();
  const showReply = frame > 60;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <SceneBg imgKey="phone" overlay={0.4} />
      <div
        style={{
          opacity: fadeIn(frame, 0, 20),
          width: "88%",
          background: "rgba(0,0,0,0.7)",
          borderRadius: 32,
          padding: 48,
          border: `1px solid ${NEON}44`,
          boxShadow: `0 0 40px ${NEON}22`,
        }}
      >
        <p style={{ color: GRAY, fontSize: 36, margin: "0 0 24px" }}>
          Cửa hàng của bạn
        </p>
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: 20,
            padding: "24px 32px",
            marginBottom: 20,
          }}
        >
          <p style={{ color: WHITE, fontSize: 40, margin: 0 }}>
            🧑 "Shop còn size M không? Ship bao lâu?"
          </p>
        </div>
        {showReply && (
          <div
            style={{
              background: `${NEON}18`,
              border: `1px solid ${NEON}55`,
              borderRadius: 20,
              padding: "24px 32px",
              opacity: fadeIn(frame, 60, 15),
            }}
          >
            <p style={{ color: NEON, fontSize: 36, margin: "0 0 12px", fontWeight: 700 }}>
              🤖 AI Agent trả lời ngay:
            </p>
            <p style={{ color: WHITE, fontSize: 38, margin: 0, lineHeight: 1.5 }}>
              "Dạ shop còn size M ạ! Ship nhanh 2–3 ngày. Bạn muốn đặt ngay không?"
            </p>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 4: Intro 5 bước (21–26s = frames 630–779) ──────────────────────────
function Scene4() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame, fps, config: { damping: 18 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <SceneBg />
      <div style={{ textAlign: "center", opacity: fadeIn(frame, 0, 20) }}>
        <p
          style={{
            fontSize: 180,
            fontWeight: 900,
            color: NEON,
            margin: 0,
            lineHeight: 1,
            textShadow: `0 0 60px ${NEON}`,
            transform: `scale(${interpolate(sp, [0, 1], [0.5, 1])})`,
          }}
        >
          5
        </p>
        <p style={{ fontSize: 48, color: WHITE, margin: "24px 0 0", padding: "0 80px", lineHeight: 1.4 }}>
          việc nên làm ngay —{" "}
          <span style={{ color: GRAY }}>dù bạn dùng ChatGPT Ads hay không.</span>
        </p>
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 5: Checklist (26–50s = frames 780–1499) ────────────────────────────
const CHECKLIST = [
  "Viết kịch bản trả lời tự động cho 10 câu hỏi phổ biến nhất",
  "Chọn 1 sản phẩm chủ lực để test AI Agent trước",
  "Tích hợp chatbot vào quảng cáo hiện tại",
  "Đo tỉ lệ chuyển đổi trước và sau khi dùng AI",
  "Lên kế hoạch nội dung cho AI phản hồi đúng brand voice",
];

function Scene5() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", padding: "120px 80px" }}>
      <SceneBg imgKey="desk" overlay={0.5} />
      <p style={{ fontSize: 52, fontWeight: 800, color: NEON, margin: "0 0 48px", textShadow: `0 0 24px ${NEON}88` }}>
        5 bước hành động ngay:
      </p>
      {CHECKLIST.map((item, i) => {
        const delay = i * 28;
        const op = fadeIn(frame, delay, 18);
        const x = interpolate(op, [0, 1], [-60, 0]);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 28,
              marginBottom: 36,
              opacity: op,
              transform: `translateX(${x}px)`,
            }}
          >
            <span
              style={{
                fontSize: 44,
                color: NEON,
                fontWeight: 900,
                flexShrink: 0,
                textShadow: `0 0 16px ${NEON}`,
              }}
            >
              {op > 0.9 ? "✓" : `${i + 1}`}
            </span>
            <p style={{ fontSize: 40, color: WHITE, margin: 0, lineHeight: 1.45 }}>
              {item}
            </p>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

// ── Scene 6: Insight (50–59.5s = frames 1500–1784) ───────────────────────────
function Scene6() {
  const frame = useCurrentFrame();
  const lines = [
    "AI không thay thế bạn.",
    "AI thay thế phần việc bạn không có thời gian làm.",
    <><NeonText>Người thắng là người dùng AI sớm nhất.</NeonText></>,
  ];
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px" }}>
      <SceneBg />
      <div>
        {lines.map((line, i) => (
          <p
            key={i}
            style={{
              fontSize: i === 2 ? 56 : 48,
              fontWeight: i === 2 ? 800 : 500,
              color: WHITE,
              lineHeight: 1.4,
              margin: "0 0 40px",
              opacity: fadeIn(frame, i * 30, 20),
            }}
          >
            {line}
          </p>
        ))}
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 7: CTA (59.5–72s = frames 1785–2159) ───────────────────────────────
function Scene7() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <SceneBg imgKey="city" overlay={0.45} />
      <div style={{ textAlign: "center", padding: "0 80px" }}>
        <p
          style={{
            fontSize: 52,
            color: WHITE,
            lineHeight: 1.4,
            margin: "0 0 32px",
            opacity: fadeIn(frame, 0, 20),
          }}
        >
          Bạn đang ở đâu trong hành trình AI Marketing này?
        </p>
        <p
          style={{
            fontSize: 44,
            color: GRAY,
            margin: "0 0 48px",
            opacity: fadeIn(frame, 25, 20),
          }}
        >
          Comment bên dưới để cùng thảo luận.
        </p>
        <div style={{ opacity: fadeIn(frame, 50, 25) }}>
          <p
            style={{
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: 8,
              margin: "0 0 24px",
            }}
          >
            <NeonText>LATIO</NeonText>
          </p>
          <p style={{ fontSize: 36, color: GRAY, margin: 0 }}>
            #ChatGPTAds &nbsp; #AIAgent &nbsp; #AIMarketing
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── Main composition ──────────────────────────────────────────────────────────
export const ChatGPTAdsVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ fontFamily: "'Be Vietnam Pro', 'Inter', sans-serif", background: NAVY }}>
      {/* Background music — full duration, ducked */}
      <Audio src={MUSIC_URL} volume={0.25} />

      {/* Per-scene VO */}
      <Sequence from={120} durationInFrames={240}><Audio src={VO[2]} volume={1} /></Sequence>
      <Sequence from={360} durationInFrames={270}><Audio src={VO[3]} volume={1} /></Sequence>
      <Sequence from={630} durationInFrames={150}><Audio src={VO[4]} volume={1} /></Sequence>
      <Sequence from={780} durationInFrames={720}><Audio src={VO[5]} volume={1} /></Sequence>
      <Sequence from={1500} durationInFrames={285}><Audio src={VO[6]} volume={1} /></Sequence>
      <Sequence from={1785} durationInFrames={375}><Audio src={VO[7]} volume={1} /></Sequence>

      {/* Scenes */}
      <Sequence from={0}    durationInFrames={120}><Scene1 /></Sequence>
      <Sequence from={120}  durationInFrames={240}><Scene2 /></Sequence>
      <Sequence from={360}  durationInFrames={270}><Scene3 /></Sequence>
      <Sequence from={630}  durationInFrames={150}><Scene4 /></Sequence>
      <Sequence from={780}  durationInFrames={720}><Scene5 /></Sequence>
      <Sequence from={1500} durationInFrames={285}><Scene6 /></Sequence>
      <Sequence from={1785} durationInFrames={375}><Scene7 /></Sequence>
    </AbsoluteFill>
  );
};
