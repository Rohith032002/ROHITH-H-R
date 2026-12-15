import test from 'node:test';
import assert from 'node:assert/strict';
import { generateTJointMesh, getElementCursorHighlight } from './tjointMesh';

test('generateTJointMesh refines from 7.0 mm coarse to 3.0 mm fine with increasing element counts', () => {
  const coarse = generateTJointMesh('coarse');
  const medium = generateTJointMesh('medium');
  const fine = generateTJointMesh('fine');

  assert.equal(coarse.meshSizeLabel, '7.0 mm');
  assert.equal(medium.meshSizeLabel, '5.0 mm');
  assert.equal(fine.meshSizeLabel, '3.0 mm');

  assert.ok(coarse.elementCount < medium.elementCount);
  assert.ok(medium.elementCount < fine.elementCount);
});

test('every generated mesh element has valid polygon vertices and fillet hotspots have peak stress > 0.7', () => {
  const fine = generateTJointMesh('fine');
  let maxStress = 0;

  for (const el of fine.elements) {
    assert.ok(el.points.length >= 3 && el.points.length <= 4);
    assert.ok(el.cx >= 60 && el.cx <= 540);
    assert.ok(el.cy >= 58 && el.cy <= 362);
    if (el.filletStress > maxStress) {
      maxStress = el.filletStress;
    }
  }

  assert.ok(maxStress > 0.7);
});

test('getElementCursorHighlight scores nearby centroids higher than distant ones', () => {
  const near = getElementCursorHighlight({ cx: 250, cy: 270 }, { x: 255, y: 272 });
  const far = getElementCursorHighlight({ cx: 80, cy: 330 }, { x: 255, y: 272 });
  const none = getElementCursorHighlight({ cx: 250, cy: 270 }, null);

  assert.ok(near > 0.85);
  assert.equal(far, 0);
  assert.equal(none, 0);
});
