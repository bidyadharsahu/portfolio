'use client';

/**
 * The Butchery Studio-inspired 3-layer progressive frosted edge glass at top & bottom viewport rims.
 */
export default function EdgeGlass() {
  return (
    <>
      <div className="tbs-edge-glass tbs-edge-glass--top" aria-hidden="true">
        <span className="tbs-edge-glass__layer" />
        <span className="tbs-edge-glass__layer" />
        <span className="tbs-edge-glass__layer" />
      </div>
      <div className="tbs-edge-glass tbs-edge-glass--bottom" aria-hidden="true">
        <span className="tbs-edge-glass__layer" />
        <span className="tbs-edge-glass__layer" />
        <span className="tbs-edge-glass__layer" />
      </div>
    </>
  );
}
