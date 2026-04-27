/**
 * Static color orbs — deep teal-blue family.
 * No animation per spec; orbs exist only to give the glass layers
 * something to refract and bleed color through.
 */
export function BackgroundOrbs() {
  return (
    <>
      {/* Primary orb — top-right */}
      <div
        className="orb"
        aria-hidden="true"
        style={{
          width: "780px",
          height: "780px",
          top: "-280px",
          right: "-220px",
          background:
            "radial-gradient(circle at 30% 30%, rgba(21,89,119,0.55) 0%, rgba(13,68,102,0.32) 40%, rgba(13,68,102,0) 70%)",
          filter: "blur(110px)",
        }}
      />
      {/* Secondary orb — bottom-left, darker shade of same family */}
      <div
        className="orb"
        aria-hidden="true"
        style={{
          width: "560px",
          height: "560px",
          bottom: "-240px",
          left: "-180px",
          background:
            "radial-gradient(circle at 50% 50%, rgba(7,44,66,0.55) 0%, rgba(5,31,48,0.30) 45%, rgba(5,31,48,0) 75%)",
          filter: "blur(120px)",
        }}
      />
    </>
  );
}
