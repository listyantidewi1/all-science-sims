import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

for (const id of [false, true]) {
  const local = (en, ind) => id ? ind : en;
  async function open(page, path, query = '') {
    await page.goto((id ? '/id' : '') + '/physics/' + path + '/?autostart=1' + query);
    const stage = page.locator('.sim-stage');
    await expect(stage.locator('canvas').first()).toBeVisible();
    return {
      stage, panel: stage.locator('.lab-panel'), readout: stage.locator('.sim-readout'),
      record: stage.locator('.lab-record').first(),
      ranges: stage.locator('.sim-controls input[type=range]'),
    };
  }
  test.describe(id ? 'ID' : 'EN', () => {
    test('a race reveals results only as the racers finish', async ({page}) => {
      const {stage, ranges, readout, record, panel} = await open(page,'rotational-dynamics','&angle=5');
      const first = local('4.047','4,047');
      await expect(readout).not.toContainText(first);
      await record.click();
      await expect(panel.locator('.lab-empty')).toBeVisible();
      await ranges.first().press('End');
      await expect(readout).toContainText(first);
      await record.click();
      await expect(panel.locator('tbody')).toContainText(local('4.837','4,837'));
      await ranges.nth(1).press('ArrowRight');
      await expect(ranges.first()).toHaveValue('0');
      await expect(stage.locator('canvas').first()).not.toHaveAttribute('aria-label', /4[.,]047/);
    });
    test('only an observed collision can supply final velocities', async ({page}) => {
      const {ranges, record, panel, readout} = await open(page,'collisions-1d');
      await record.click();
      await expect(panel.locator('.lab-empty')).toBeVisible();
      await ranges.first().press('End');
      await record.click();
      const cells = panel.locator('tbody tr').first().locator('td');
      await expect(cells.nth(6)).toHaveText(local('-2.00','-2,00'));
      await expect(cells.nth(7)).toHaveText(local('4.00','4,00'));
      await ranges.nth(5).press('Home');
      await expect(ranges.first()).toHaveValue('0');
      await ranges.first().press('End');
      await record.click();
      await expect(panel.locator('tbody tr').last().locator('td').nth(7)).toHaveText(local('1.00','1,00'));
      await ranges.nth(2).press('Home');
      await ranges.first().press('End');
      await expect(readout).toContainText(local('No collision','Tidak terjadi tumbukan'));
      await record.click();
      await expect(panel.locator('tbody tr')).toHaveCount(2);
    });
    test('release has no orbital period and the recorded force requires a string', async ({page}) => {
      const {stage, readout, record, panel} = await open(page,'circular-motion','&speed=4');
      await expect(readout).toContainText(local('8.00 N','8,00 N'));
      await expect(panel).not.toContainText('Fc ∝ v²');
      await stage.getByRole('button',{name:local('Cut string','Putus tali'), exact:true}).click();
      await expect(readout).toContainText('Fc = 0 N');
      await expect(readout).not.toContainText('ω =');
      await record.click();
      await expect(panel.locator('.lab-empty')).toBeVisible();
      await expect(stage.locator('canvas').first()).toHaveAttribute('aria-label', /0 N/);
    });
  });
}

test('1D signs, conservation and converted energy across the slider ranges',async () => {
  const { collision } = await import('../src/sims/physics/collisions-1d/model.js');
  for (const m1 of [0.5,1,10]) for (const m2 of [0.5,1,10])
    for (const v1 of [-8,-1,0,4,8]) for (const v2 of [-8,-2,0,2,8])
      for (const e of [0,0.5,1]) {
        const s = {m1,m2,v1,v2,e};
        const before = collision(s,0.49), after = collision(s,1);
        if (before.hit || after.hit !== (v1>v2) || before.x1>before.x2 || after.x1>after.x2+1e-10 ||
            Math.abs(after.p-before.p)>1e-10) throw Error(JSON.stringify(s));
        const converted = v1>v2 ? (1-e**2)*m1*m2*(v1-v2)**2/(2*(m1+m2)) : 0;
        if (Math.abs(after.k0-after.k-converted)>1e-9) throw Error(JSON.stringify(s));
      }
  for (const [e,a,b,k] of [[0,1,1,1],[0.5,-0.5,2.5,3.25],[1,-2,4,10]]) {
    expect(collision({m1:1,m2:1,v1:4,v2:-2,e},0.5)).toMatchObject({a,b,k,p:2,hit:true});
  }
});
